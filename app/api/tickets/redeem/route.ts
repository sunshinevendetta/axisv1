import { NextResponse } from "next/server";
import { isTicketEvent } from "@/src/lib/ticket-events";
import { staffAuthorized } from "@/src/lib/tickets";

import { redeemTicket } from "@/src/lib/ticket-store";

export const runtime = "nodejs";
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !isTicketEvent(body.event) || typeof body.token !== "string" || !/^[a-f0-9]{64}$/.test(body.token)) return NextResponse.json({ error: "Invalid ticket" }, { status: 400 });
  if (!staffAuthorized(request, body.event)) return NextResponse.json({ error: "This event's staff key is required" }, { status: 401 });
  try {
    const admitted = await redeemTicket(body.token, body.event);
    if (!admitted) return NextResponse.json({ error: "Invalid, already used, refunded, or wrong-event ticket." }, { status: 409 });
    return NextResponse.json({ admitted: true, name: admitted.name });
  } catch {
    return NextResponse.json({ error: "Ticket service unavailable. Do not admit yet; retry validation." }, { status: 503, headers: { "Retry-After": "5" } });
  }
}
