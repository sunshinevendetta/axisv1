import { randomBytes, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isTicketEvent, ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";
import { newTicketToken, ticketOrigin, ticketStripe } from "@/src/lib/tickets";

import { reserveTicket, withTicketStore } from "@/src/lib/ticket-store";

export const runtime = "nodejs";
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !isTicketEvent(body.event) || typeof body.name !== "string" || body.name.trim().length < 2 || body.name.length > 150 || typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || typeof body.phone !== "string" || body.phone.length < 7 || body.phone.length > 40) return NextResponse.json({ error: "Enter a valid name, email and phone." }, { status: 400 });
  const eventId = body.event as TicketEvent;
  try {
    if (!process.env.STRIPE_WEBHOOK_SECRET || !process.env.BREVO_SMTP_PASS) throw new Error("Ticket delivery is not configured");
    const stripe = ticketStripe();
    const id = randomUUID();
    const reserved = await reserveTicket({ id, event: body.event, email: body.email.trim().toLowerCase(), name: body.name.trim(), phone: body.phone.trim(), token: newTicketToken(), status: "reserved", createdAt: new Date().toISOString() }, ticketEvents[eventId].capacity);
    if (!reserved) return NextResponse.json({ error: "Tickets are sold out or temporarily reserved. Please try again later." }, { status: 409 });
    const event = ticketEvents[eventId];
    // Never release a reservation after an ambiguous Stripe/network failure.
    const session = await stripe.checkout.sessions.create({
      mode: "payment", customer_email: body.email.trim().toLowerCase(),
      integration_identifier: `axis_tickets_${Array.from(randomBytes(8), (byte) => String.fromCharCode(97 + byte % 26)).join("")}`,
      line_items: [
        { price_data: { currency: "mxn", unit_amount: event.admission, product_data: { name: event.name } }, quantity: 1 },
        { price_data: { currency: "mxn", unit_amount: event.fee, product_data: { name: "AXIS fee" } }, quantity: 1 },
      ],
      automatic_tax: { enabled: false },
      metadata: { ticket_id: id, event_id: body.event },
      payment_intent_data: { metadata: { ticket_id: id, event_id: body.event } },
      expires_at: Math.floor(Date.now() / 1000) + 1800,
      success_url: `${ticketOrigin()}/tickets/confirmation`, cancel_url: `${ticketOrigin()}/${body.event}`,
    }, { idempotencyKey: `ticket-${id}` });
    await withTicketStore((state) => { const ticket = state.tickets.find((item) => item.id === id); if (ticket) ticket.sessionId = session.id; });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Ticket checkout failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Checkout is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}
