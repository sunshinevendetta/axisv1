import { NextResponse } from "next/server";
import { staffAuthorized } from "@/src/lib/tickets";
import { withTicketStore } from "@/src/lib/ticket-store";
import { isTicketEvent } from "@/src/lib/ticket-events";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const event: unknown = body?.event ?? "posadacasaluma";
  if (!isTicketEvent(event)) return NextResponse.json({ error: "Unknown event" }, { status: 400 });
  if (!staffAuthorized(request, event)) return NextResponse.json({ error: "This event's staff key is required" }, { status: 401 });
  if (!body || typeof body.token !== "string" || !/^[a-f0-9]{64}$/.test(body.token)) return NextResponse.json({ error: "Invalid demo QR" }, { status: 400 });
  const admitted = await withTicketStore((state) => {
    const ticket = state.tickets.find((item) => item.token === body.token && item.event === event && item.status === "demo");
    if (!ticket || ticket.usedAt) return null;
    ticket.usedAt = new Date().toISOString();
    return { name: ticket.name };
  }, "demo");
  return admitted ? NextResponse.json({ admitted: true, demo: true, name: admitted.name }) : NextResponse.json({ error: "Demo QR invalid or already used" }, { status: 409 });
}
