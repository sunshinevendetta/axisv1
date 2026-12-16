import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { ticketStorageConfigured, withTicketStore } from "@/src/lib/ticket-store";
import Stripe from "stripe";
import QRCode from "qrcode";
import nodemailer from "nodemailer";
import { isTicketEvent, ticketEvents, ticketPaymentLinkIds } from "@/src/lib/ticket-events";
import { ticketEmail } from "@/src/lib/ticket-email";
import type { StoredTicket } from "@/src/lib/ticket-store";
import type { TicketEvent } from "@/src/lib/ticket-events";

export function ticketStripe() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("Stripe is not configured");
  return new Stripe(process.env.STRIPE_SECRET_KEY, { timeout: 10000, maxNetworkRetries: 1 });
}
export function ticketOrigin() {
  const origin = new URL(process.env.TICKETS_BASE_URL || "https://axis.show");
  if (process.env.NODE_ENV === "production" && origin.protocol !== "https:") throw new Error("HTTPS required");
  return origin.origin;
}
export function newTicketToken() { return randomBytes(32).toString("hex"); }
const staffSecretNames: Record<TicketEvent, string> = {
  posadacasaluma: "TICKETS_POSADA_STAFF_SECRET",
  festivalsimbiosis: "TICKETS_SIMBIOSIS_STAFF_SECRET",
};

function eventStaffSecret(event: TicketEvent) {
  const secret = process.env[staffSecretNames[event]];
  return secret && /^[\x20-\x7e]{32,}$/.test(secret) ? secret : null;
}

export function ticketConfiguration(event: TicketEvent) {
  return {
    storage: ticketStorageConfigured(),
    webhook: !!process.env.STRIPE_WEBHOOK_SECRET,
    email: !!(process.env.BREVO_SMTP_USER && process.env.BREVO_SMTP_PASS),
    staff: !!eventStaffSecret(event),
  };
}

export function paymentLinkEvent(session: Stripe.Checkout.Session): TicketEvent | null {
  const link = typeof session.payment_link === "string" ? session.payment_link : session.payment_link?.id;
  for (const event of Object.keys(ticketPaymentLinkIds) as TicketEvent[]) {
    const expected = (event === "posadacasaluma" ? process.env.STRIPE_POSADA_PAYMENT_LINK_ID : process.env.STRIPE_SIMBIOSIS_PAYMENT_LINK_ID) || ticketPaymentLinkIds[event];
    if (link === expected) return event;
  }
  return null;
}

async function issuePaymentLinkTickets(session: Stripe.Checkout.Session, eventId: TicketEvent) {
  const event = ticketEvents[eventId];
  const unit = event.admission + event.fee;
  const quantity = (session.amount_total ?? 0) / unit;
  const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  const email = session.customer_details?.email || session.customer_email;
  if ((session.metadata?.event_id && session.metadata.event_id !== eventId) || session.mode !== "payment" || session.currency !== "mxn" ||
      !Number.isInteger(quantity) || quantity < 1 || quantity > 10 || !intent || !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      (session.amount_subtotal != null && session.amount_subtotal !== session.amount_total) ||
      (session.total_details && (session.total_details.amount_discount !== 0 || session.total_details.amount_tax !== 0 || session.total_details.amount_shipping !== 0))) throw new Error("Payment Link purchase does not match event pricing");
  return withTicketStore((state) => {
    const existing = state.tickets.filter((ticket) => ticket.sessionId === session.id);
    if (existing.length) {
      if (existing.length !== quantity || existing.some((ticket) => ticket.event !== eventId || ticket.paymentIntent !== intent || ticket.email !== email.toLowerCase())) throw new Error("Order does not match existing tickets");
      return existing.map((ticket) => ticket.id);
    }
    const ids: string[] = [];
    for (let index = 0; index < quantity; index++) {
      const id = `${session.id}-${index + 1}`;
      let token: string;
      do { token = newTicketToken(); } while (state.tickets.some((ticket) => ticket.token === token));
      state.tickets.push({
        id, orderId: session.id, sessionId: session.id, event: eventId,
        email: email.toLowerCase(), name: session.customer_details?.individual_name || session.customer_details?.name || "Guest", phone: session.customer_details?.phone || "",
        ordinal: index + 1, orderQuantity: quantity,
        paymentIntent: intent, token,
        status: state.revokedIntents.includes(intent) ? "revoked" : "paid",
        createdAt: new Date().toISOString(),
      });
      ids.push(id);
    }
    return ids;
  });
}

// A persisted lease separates external email delivery from atomic state writes.
// A crash can resend the same email/QR, but can never create another admission.
export async function deliverTicket(id: string, namespace: "live" | "demo" = "live") {
  const leaseId = randomUUID();
  const ticket = await withTicketStore((state) => {
    const item = state.tickets.find((candidate) => candidate.id === id);
    if (!item || item.emailedAt || item.status !== (namespace === "demo" ? "demo" : "paid")) return null;
    if (item.deliveryLease && Date.parse(item.deliveryLease.expiresAt) > Date.now()) throw new Error("Ticket delivery in progress; retry required");
    item.deliveryLease = { id: leaseId, expiresAt: new Date(Date.now() + 120000).toISOString() };
    item.deliveryAttempts = (item.deliveryAttempts || 0) + 1;
    return { ...item };
  }, namespace);
  if (!ticket) return;
  try {
    if (!isTicketEvent(ticket.event) || !ticket.token) throw new Error("Invalid ticket delivery");
    const url = `${ticketOrigin()}/${namespace === "demo" ? "posadademo/ticket" : "tickets"}/${ticket.token}`;
    await sendTicketMail(ticket, ticket.event, url, namespace === "demo");
    await withTicketStore((state) => {
      const item = state.tickets.find((candidate) => candidate.id === id);
      if (item?.deliveryLease?.id === leaseId) {
        item.emailedAt = new Date().toISOString();
        delete item.deliveryLease;
        delete item.deliveryError;
      }
    }, namespace);
  } catch (error) {
    await withTicketStore((state) => {
      const item = state.tickets.find((candidate) => candidate.id === id);
      if (item?.deliveryLease?.id === leaseId) {
        delete item.deliveryLease;
        item.deliveryError = "Email delivery failed; retry required";
      }
    }, namespace);
    throw error;
  }
}

export async function deliverTickets(ids: string[]) {
  let failed = false;
  for (let index = 0; index < ids.length; index += 2) {
    const results = await Promise.allSettled(ids.slice(index, index + 2).map((id) => deliverTicket(id)));
    if (results.some((result) => result.status === "rejected")) failed = true;
  }
  if (failed) throw new Error("Some ticket emails need delivery retries");
}

export function staffEvent(request: Request): TicketEvent | null {
  const actual = request.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!actual) return null;
  const matches = (Object.keys(staffSecretNames) as TicketEvent[]).filter((event) => {
    const expected = eventStaffSecret(event);
    return !!expected && Buffer.byteLength(actual) === Buffer.byteLength(expected) && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
  });
  // Misconfigured duplicate keys must never authorize both events.
  return matches.length === 1 ? matches[0] : null;
}

export function staffAuthorized(request: Request, event: TicketEvent) {
  return staffEvent(request) === event;
}
export async function fulfillTicket(session: Stripe.Checkout.Session, options: { deliver?: boolean } = {}) {
  if (session.payment_status !== "paid" || session.status !== "complete") return [];
  const event = paymentLinkEvent(session);
  if (event) {
    const ids = await issuePaymentLinkTickets(session, event);
    if (options.deliver !== false) await deliverTickets(ids);
    return ids;
  }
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
      // A delayed successful payment can follow an expiry/failure notification.
      // Verified payment for the same session takes precedence; refunds above do not.
      if (maximum) {
        ticket.email = email!;
        ticket.name = session.customer_details?.name || "Guest";
        ticket.phone = session.customer_details?.phone || "";
        ticket.ordinal = index + 1;
        ticket.orderQuantity = quantity;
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
  if (options.deliver !== false) await deliverTickets(ids);
  return ids;
}

export async function sendTicketMail(ticket: StoredTicket, event: TicketEvent, url: string, demo = false) {
  if (demo ? ticket.status !== "demo" : ticket.status !== "paid" || !ticket.sessionId || !ticket.paymentIntent) throw new Error("Ticket is not eligible for delivery");
  if (!ticket.token) throw new Error("Ticket QR token required");
  const recipient = ticket.deliveryEmail || ticket.email;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) throw new Error("Valid ticket delivery email required");
  const qr = await QRCode.toBuffer(url, { width: 600, margin: 4, errorCorrectionLevel: "M" });
  const transport = nodemailer.createTransport({
    host: process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com", port: Number(process.env.BREVO_SMTP_PORT) || 587,
    secure: Number(process.env.BREVO_SMTP_PORT) === 465,
    requireTLS: process.env.NODE_ENV === "production",
    auth: { user: process.env.BREVO_SMTP_USER, pass: process.env.BREVO_SMTP_PASS },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
  });
  const sent = await transport.sendMail({
    messageId: `<axis-ticket-${ticket.id}@axis.show>`,
    from: `"AXIS Tickets" <${process.env.CUSTOM_FROM || "rsvp@axis.show"}>`, to: recipient,
    replyTo: process.env.ADMIN_EMAIL || "hello@axis.show",
    ...ticketEmail({ ...ticket, email: recipient }, event, url, qr, demo),
  });
  if (!sent.accepted.length) throw new Error("Ticket email was not accepted");
}
