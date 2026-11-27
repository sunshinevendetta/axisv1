import { NextResponse } from "next/server";
import { staffAuthorized } from "@/src/lib/tickets";
import { withTicketStore } from "@/src/lib/ticket-store";

export async function POST(request: Request) {
  if (!staffAuthorized(request)) return NextResponse.json({ error: "Staff key required" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.token !== "string" || !/^[a-f0-9]{64}$/.test(body.token)) return NextResponse.json({ error: "Invalid demo QR" }, { status: 400 });
  const admitted = await withTicketStore((state) => {
    const ticket = state.tickets.find((item) => item.token === body.token && item.status === "demo");
    if (!ticket || ticket.usedAt) return null;
    ticket.usedAt = new Date().toISOString();
    return { name: ticket.name };
  }, "demo");
  return admitted ? NextResponse.json({ admitted: true, demo: true, name: admitted.name }) : NextResponse.json({ error: "Demo QR invalid or already used" }, { status: 409 });
}
