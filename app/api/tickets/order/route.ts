import { after, NextResponse } from "next/server";
import { withTicketStore } from "@/src/lib/ticket-store";
import { ticketEvents, isTicketEvent } from "@/src/lib/ticket-events";
import { deliverTickets, fulfillTicket, paymentLinkEvent, ticketStripe } from "@/src/lib/tickets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

// Checkout Session IDs are private bearer credentials, like the QR token.
// Tickets must be verified by a signed webhook or a server-side Stripe lookup.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("session_id");
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
  if (!id || !/^cs_(?:live|test)_[a-zA-Z0-9]{16,200}$/.test(id)) return NextResponse.json({ error: "Invalid order" }, { status: 400, headers });
  try {
    const readTickets = () => withTicketStore((state) => state.tickets.filter((ticket) => ticket.sessionId === id));
    let tickets = await readTickets();
    if (!tickets.some((ticket) => ticket.status === "paid" || ticket.status === "revoked") && process.env.STRIPE_SECRET_KEY) {
      // Webhooks remain the durable fulfillment path. A verified lookup also
      // recovers a paid purchase when its webhook is delayed or was missed.
      try {
        const session = await ticketStripe().checkout.sessions.retrieve(id);
        if (process.env.VERCEL_ENV && session.livemode !== (process.env.VERCEL_ENV === "production")) throw new Error("Wrong Stripe environment");
        if (paymentLinkEvent(session) || session.metadata?.ticket_id) {
          const ids = await fulfillTicket(session, { deliver: false });
          if (ids.length) after(async () => {
            try { await deliverTickets(ids); }
            catch (error) { console.error("Confirmation ticket delivery pending", error instanceof Error ? error.message : "Unknown error"); }
          });
        }
      } catch (error) {
        console.error("Ticket confirmation reconciliation pending", error instanceof Error ? error.message : "Unknown error");
      }
      tickets = await readTickets();
    }
    if (!tickets.length || tickets.every((ticket) => ticket.status === "reserved" || ticket.status === "expired")) return NextResponse.json({ status: "pending" }, { status: 202, headers });
    const first = tickets[0];
    if (!isTicketEvent(first.event)) throw new Error("Unknown ticket event");
    return NextResponse.json({
      status: tickets.some((ticket) => ticket.status === "paid") ? "paid" : "revoked",
      event: ticketEvents[first.event].name,
      tickets: tickets.filter((ticket) => ticket.status === "paid" && ticket.token).map((ticket) => ({
        id: ticket.id, url: `/tickets/${ticket.token}`, used: !!ticket.usedAt, emailSent: !!ticket.emailedAt,
      })),
    }, { headers });
  } catch {
    return NextResponse.json({ error: "Order temporarily unavailable. Please try again." }, { status: 503, headers });
  }
}
