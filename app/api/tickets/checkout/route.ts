import { NextResponse } from "next/server";
import { isTicketEvent, ticketPaymentLinks } from "@/src/lib/ticket-events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store, max-age=0" };

export async function GET(request: Request) {
  const event = new URL(request.url).searchParams.get("event");
  if (!isTicketEvent(event)) return NextResponse.json({ error: "Unknown event." }, { status: 400 });
  return NextResponse.redirect(ticketPaymentLinks[event], { status: 303, headers });
}

// Cached clients using the old POST endpoint can still open hosted checkout.
// Attendee details are collected by Stripe, never required by this route.
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const event = typeof body === "object" && body !== null && "event" in body ? body.event : undefined;
  if (!isTicketEvent(event)) return NextResponse.json({ error: "Unknown event." }, { status: 400 });
  return NextResponse.json({ url: ticketPaymentLinks[event] }, { headers });
}
