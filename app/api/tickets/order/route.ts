import { NextResponse } from "next/server";
import { withTicketStore } from "@/src/lib/ticket-store";
import { ticketEvents, isTicketEvent } from "@/src/lib/ticket-events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Checkout Session IDs are private bearer credentials, like the QR token.
// Only persisted, webhook-verified tickets can be returned by this endpoint.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("session_id");
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
  if (!id || !/^cs_(?:live|test)_[a-zA-Z0-9]{16,200}$/.test(id)) return NextResponse.json({ error: "Invalid order" }, { status: 400, headers });
  try {
    const tickets = await withTicketStore((state) => state.tickets.filter((ticket) => ticket.sessionId === id));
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
