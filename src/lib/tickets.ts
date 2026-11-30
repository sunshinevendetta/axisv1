import { randomBytes, timingSafeEqual } from "node:crypto";
import { withTicketStore } from "@/src/lib/ticket-store";
import Stripe from "stripe";
import QRCode from "qrcode";
import nodemailer from "nodemailer";
import { isTicketEvent, ticketEvents } from "@/src/lib/ticket-events";
import { ticketEmail } from "@/src/lib/ticket-email";
import type { StoredTicket } from "@/src/lib/ticket-store";
import type { TicketEvent } from "@/src/lib/ticket-events";

export function ticketStripe() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("Stripe is not configured");
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}
export function ticketOrigin() {
  const origin = new URL(process.env.TICKETS_BASE_URL || "https://axis.show");
  if (process.env.NODE_ENV === "production" && origin.protocol !== "https:") throw new Error("HTTPS required");
  return origin.origin;
}
export function newTicketToken() { return randomBytes(32).toString("hex"); }
export function staffAuthorized(request: Request) {
  const expected = process.env.TICKETS_STAFF_SECRET;
  const actual = request.headers.get("authorization")?.replace(/^Bearer /, "");
  return !!expected && expected.length >= 32 && !!actual && Buffer.byteLength(actual) === Buffer.byteLength(expected) && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}
export async function fulfillTicket(session: Stripe.Checkout.Session) {
  if (session.payment_status !== "paid" || session.status !== "complete") return;
  const ids = await withTicketStore((state) => {
    const first = state.tickets.find((item) => item.id === session.metadata?.ticket_id);
    if (!first || !isTicketEvent(first.event)) throw new Error("Unknown ticket reservation");
    const event = ticketEvents[first.event];
    const unit = event.admission + event.fee;
    const maximum = session.metadata?.ticket_quantity_max;
    const quantity = maximum ? (session.amount_total ?? 0) / unit : 1;
    const tickets = first.orderId ? state.tickets.filter((item) => item.orderId === first.orderId) : [first];
    if (session.metadata?.event_id !== first.event || session.currency !== "mxn" || session.mode !== "payment" ||
        !Number.isInteger(quantity) || quantity < 1 || quantity > tickets.length ||
        (maximum && Number(maximum) !== tickets.length) || session.amount_total !== unit * quantity ||
        tickets.some((ticket) => ticket.sessionId && ticket.sessionId !== session.id)) throw new Error("Payment does not match reservation");
    const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
    if (!intent) throw new Error("Completed payment intent required");
    const email = session.customer_details?.email || session.customer_email;
    if (maximum && !email) throw new Error("Customer email required");
    const paidIds: string[] = [];
    for (const [index, ticket] of tickets.entries()) {
      if (ticket.status === "revoked" || state.revokedIntents.includes(intent)) { ticket.status = "revoked"; continue; }
      if (index >= quantity) { ticket.status = "expired"; continue; }
      if (ticket.status === "expired") throw new Error("Reservation expired");
      if (maximum) {
        ticket.email = email!;
        ticket.name = session.customer_details?.name || "Guest";
        ticket.phone = session.customer_details?.phone || "";
      }
      ticket.status = "paid";
      ticket.sessionId = session.id;
      ticket.paymentIntent = intent;
      if (!ticket.token) {
        do { ticket.token = newTicketToken(); }
        while (state.tickets.some((item) => item.id !== ticket.id && item.token === ticket.token));
      }
      paidIds.push(ticket.id);
    }
    return paidIds;
  });
  for (const id of ids) await withTicketStore(async (state) => {
    const ticket = state.tickets.find((item) => item.id === id);
    if (!ticket || ticket.status !== "paid" || ticket.sessionId !== session.id || ticket.emailedAt) return;
    if (!isTicketEvent(ticket.event) || !ticket.token) throw new Error("Invalid paid ticket");
    const url = `${ticketOrigin()}/tickets/${ticket.token}`;
    await sendTicketMail(ticket, ticket.event, url);
    ticket.emailedAt = new Date().toISOString();
  });
}

export async function sendTicketMail(ticket: StoredTicket, event: TicketEvent, url: string, demo = false) {
  if (demo ? ticket.status !== "demo" : ticket.status !== "paid" || !ticket.sessionId || !ticket.paymentIntent) throw new Error("Ticket is not eligible for delivery");
  if (!ticket.token) throw new Error("Ticket QR token required");
  const qr = await QRCode.toBuffer(url, { width: 600, margin: 4, errorCorrectionLevel: "M" });
  const transport = nodemailer.createTransport({
    host: process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com", port: Number(process.env.BREVO_SMTP_PORT) || 587,
    secure: Number(process.env.BREVO_SMTP_PORT) === 465,
    requireTLS: process.env.NODE_ENV === "production",
    auth: { user: process.env.BREVO_SMTP_USER, pass: process.env.BREVO_SMTP_PASS },
    connectionTimeout: 10000, socketTimeout: 15000,
  });
  const sent = await transport.sendMail({
    from: `"AXIS Tickets" <${process.env.CUSTOM_FROM || "rsvp@axis.show"}>`, to: ticket.email,
    replyTo: process.env.ADMIN_EMAIL || "hello@axis.show",
    ...ticketEmail(ticket, event, url, qr, demo),
  });
  if (!sent.accepted.length) throw new Error("Ticket email was not accepted");
}
