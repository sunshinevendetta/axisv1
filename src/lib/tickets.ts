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
  // Persist the paid entitlement and token before delivery, so webhook retries
  // always send the same QR even if SMTP or a later JSON write fails.
  await withTicketStore((state) => {
    const ticket = state.tickets.find((item) => item.id === session.metadata?.ticket_id);
    if (!ticket) throw new Error("Unknown ticket reservation");
    if (!isTicketEvent(ticket.event)) throw new Error("Unknown ticket event");
    const event = ticketEvents[ticket.event];
    if (!event || session.metadata?.event_id !== ticket.event || session.currency !== "mxn" || session.amount_total !== event.admission + event.fee || session.mode !== "payment" || (ticket.sessionId && ticket.sessionId !== session.id)) throw new Error("Payment does not match reservation");
    const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
    if (!intent) throw new Error("Completed payment intent required");
    if (ticket.status === "revoked" || (intent && state.revokedIntents.includes(intent))) {
      ticket.status = "revoked";
      return;
    }
    if (ticket.status === "expired") throw new Error("Reservation expired");
    ticket.status = "paid";
    ticket.sessionId = session.id;
    ticket.paymentIntent = intent;
    if (!ticket.token) {
      do { ticket.token = newTicketToken(); }
      while (state.tickets.some((item) => item.id !== ticket.id && item.token === ticket.token));
    }
  });
  await withTicketStore(async (state) => {
    const ticket = state.tickets.find((item) => item.id === session.metadata?.ticket_id);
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
