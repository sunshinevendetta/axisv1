import { NextResponse } from "next/server";
import { deliverTickets, fulfillTicket, paymentLinkEvent, staffEvent, ticketConfiguration, ticketStripe } from "@/src/lib/tickets";
import { withTicketStore } from "@/src/lib/ticket-store";
import { ticketEvents } from "@/src/lib/ticket-events";

export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  const eventId = staffEvent(request);
  if (!eventId) return NextResponse.json({ error: "Event staff key required" }, { status: 401, headers });
  const configuration = ticketConfiguration(eventId);
  try {
    const summary = await withTicketStore((state) => ({
      events: Object.entries(ticketEvents).filter(([id]) => id === eventId).map(([id, event]) => {
        const tickets = state.tickets.filter((ticket) => ticket.event === id && ticket.status !== "expired");
        return {
          id, name: event.name, capacity: event.capacity,
          allocated: tickets.length, remaining: Math.max(0, event.capacity - tickets.length),
          overCapacity: Math.max(0, tickets.length - event.capacity),
          paid: tickets.filter((ticket) => ticket.status === "paid").length,
          admitted: tickets.filter((ticket) => ticket.usedAt).length,
          pendingDelivery: tickets.filter((ticket) => ticket.status === "paid" && !ticket.emailedAt).length,
        };
      }),
      pending: state.tickets.filter((ticket) => ticket.event === eventId && ticket.status === "paid" && !ticket.emailedAt).slice(0, 100).map((ticket) => ({
        id: ticket.id, event: ticket.event, sessionId: ticket.sessionId, attempts: ticket.deliveryAttempts || 0,
        error: ticket.deliveryError, inProgress: !!ticket.deliveryLease && Date.parse(ticket.deliveryLease.expiresAt) > Date.now(),
      })),
    }));
    return NextResponse.json({ configuration, ...summary }, { headers });
  } catch {
    return NextResponse.json({ configuration, error: "Ticket storage unavailable" }, { status: 503, headers });
  }
}

export async function POST(request: Request) {
  const eventId = staffEvent(request);
  if (!eventId) return NextResponse.json({ error: "Event staff key required" }, { status: 401, headers });
  const body = await request.json().catch(() => null);
  if (body && typeof body.sessionId === "string") {
    if (!/^cs_(?:live|test)_[a-zA-Z0-9]{16,200}$/.test(body.sessionId)) return NextResponse.json({ error: "Valid Stripe Checkout Session ID required" }, { status: 400, headers });
    try {
      const session = await ticketStripe().checkout.sessions.retrieve(body.sessionId);
      if (paymentLinkEvent(session) !== eventId) return NextResponse.json({ error: "Paid session not found for this event" }, { status: 404, headers });
      if (session.payment_status !== "paid" || session.status !== "complete") return NextResponse.json({ error: "Checkout session is not paid and complete" }, { status: 409, headers });
      await fulfillTicket(session);
      return NextResponse.json({ reconciled: true }, { headers });
    } catch {
      return NextResponse.json({ error: "Could not reconcile this session. Check Stripe, storage and email configuration." }, { status: 503, headers });
    }
  }
  if (!body || typeof body.ticketId !== "string" || body.ticketId.length > 250) return NextResponse.json({ error: "Ticket ID required" }, { status: 400, headers });
  try {
    const ticket = await withTicketStore((state) => {
      const item = state.tickets.find((candidate) => candidate.id === body.ticketId && candidate.event === eventId && candidate.status === "paid");
      if (!item) return null;
      if (body.resend === true && item.emailedAt && Date.parse(item.emailedAt) < Date.now() - 60000 && !item.deliveryLease) delete item.emailedAt;
      return { id: item.id, emailSent: !!item.emailedAt };
    });
    if (!ticket) return NextResponse.json({ error: "Paid ticket not found" }, { status: 404, headers });
    if (body.resend === true && ticket.emailSent) return NextResponse.json({ error: "Wait one minute before resending" }, { status: 429, headers });
    await deliverTickets([ticket.id]);
    return NextResponse.json({ sent: true }, { headers });
  } catch {
    return NextResponse.json({ error: "Delivery pending. Retry later; the original QR is retained." }, { status: 503, headers });
  }
}
