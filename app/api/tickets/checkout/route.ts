import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isTicketEvent, ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";
import { ticketOrigin, ticketStripe } from "@/src/lib/tickets";

import { reserveTicket, withTicketStore } from "@/src/lib/ticket-store";
import { createAdmissionCheckout, createDirectCheckout } from "@/src/lib/ticket-checkout";

export const runtime = "nodejs";
export async function GET(request: Request) {
  const event = new URL(request.url).searchParams.get("event");
  if (!isTicketEvent(event)) return NextResponse.json({ error: "Unknown event." }, { status: 400 });
  try {
    if (!process.env.STRIPE_WEBHOOK_SECRET || !process.env.BREVO_SMTP_PASS) throw new Error("Ticket delivery is not configured");
    const stripe = ticketStripe();
    const id = randomUUID();
    // Hold the maximum adjustable quantity so simultaneous checkouts cannot oversell.
    const maximum = await withTicketStore((state) => {
      const remaining = ticketEvents[event].capacity - state.tickets.filter((ticket) => ticket.event === event && ticket.status !== "expired").length;
      const quantity = Math.min(10, remaining);
      for (let index = 0; index < quantity; index++) state.tickets.push({
        id: index === 0 ? id : `${id}-${index}`, orderId: id, event,
        name: "", email: "", phone: "", status: "reserved", createdAt: new Date().toISOString(),
      });
      return quantity;
    });
    if (maximum < 1) return NextResponse.json({ error: "Tickets are sold out or temporarily reserved. Please try again later." }, { status: 409 });
    const session = await createDirectCheckout(stripe, event, id, maximum, ticketOrigin());
    await withTicketStore((state) => { for (const ticket of state.tickets) if (ticket.orderId === id) ticket.sessionId = session.id; });
    if (!session.url) throw new Error("Missing checkout URL");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Ticket checkout failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Checkout is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !isTicketEvent(body.event) || typeof body.name !== "string" || body.name.trim().length < 2 || body.name.length > 150 || typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || typeof body.phone !== "string" || body.phone.length < 7 || body.phone.length > 40) return NextResponse.json({ error: "Enter a valid name, email and phone." }, { status: 400 });
  const eventId = body.event as TicketEvent;
  try {
    if (!process.env.STRIPE_WEBHOOK_SECRET || !process.env.BREVO_SMTP_PASS) throw new Error("Ticket delivery is not configured");
    const stripe = ticketStripe();
    const id = randomUUID();
    const reserved = await reserveTicket({ id, event: body.event, email: body.email.trim().toLowerCase(), name: body.name.trim(), phone: body.phone.trim(), status: "reserved", createdAt: new Date().toISOString() }, ticketEvents[eventId].capacity);
    if (!reserved) return NextResponse.json({ error: "Tickets are sold out or temporarily reserved. Please try again later." }, { status: 409 });
    // Never release a reservation after an ambiguous Stripe/network failure.
    const session = await createAdmissionCheckout(stripe, eventId, { id, email: body.email.trim().toLowerCase() }, ticketOrigin());
    await withTicketStore((state) => { const ticket = state.tickets.find((item) => item.id === id); if (ticket) ticket.sessionId = session.id; });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Ticket checkout failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Checkout is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}
