import { NextResponse } from "next/server";
import { isTicketEvent } from "@/src/lib/ticket-events";
import { staffAuthorized } from "@/src/lib/tickets";

import { redeemTicket } from "@/src/lib/ticket-store";

export async function POST(request: Request) {
  if (!staffAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || !isTicketEvent(body.event) || typeof body.token !== "string" || !/^[a-f0-9]{64}$/.test(body.token)) return NextResponse.json({ error: "Invalid ticket" }, { status: 400 });
  const admitted = await redeemTicket(body.token, body.event);
  if (!admitted) return NextResponse.json({ error: "Invalid, already used, refunded, or wrong-event ticket." }, { status: 409 });
  return NextResponse.json({ admitted: true, name: admitted.name });
}
