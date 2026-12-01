import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { deliverTicket, newTicketToken, staffAuthorized, ticketOrigin } from "@/src/lib/tickets";
import { withTicketStore, type StoredTicket } from "@/src/lib/ticket-store";
import { isTicketEvent } from "@/src/lib/ticket-events";

export const runtime = "nodejs";
export const maxDuration = 60;
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const event: unknown = body?.event ?? "posadacasaluma";
  if (!isTicketEvent(event)) return NextResponse.json({ error: "Unknown event" }, { status: 400 });
  if (!staffAuthorized(request, event)) return NextResponse.json({ error: "This event's staff key is required" }, { status: 401 });
  if (!body || typeof body.name !== "string" || body.name.trim().length < 2 || body.name.length > 150 || typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return NextResponse.json({ error: "Enter a valid name and email" }, { status: 400 });
  try {
    const ticket = await withTicketStore((state) => {
      if (state.tickets.filter((item) => item.event === event && Date.parse(item.createdAt) > Date.now() - 600000).length >= 10) throw new Error("Demo send limit reached. Try again in 10 minutes.");
      let token: string;
      do { token = newTicketToken(); } while (state.tickets.some((item) => item.token === token));
      const ticket: StoredTicket = { id: randomUUID(), event, name: body.name.trim(), email: body.email.trim().toLowerCase(), phone: "", token, status: "demo", createdAt: new Date().toISOString() };
      state.tickets.push(ticket);
      return ticket;
    }, "demo");
    await deliverTicket(ticket.id, "demo");
    const url = `${ticketOrigin()}/posadademo/ticket/${ticket.token}`;
    return NextResponse.json({ sent: true, url, demo: true });
  } catch (error) {
    console.error("Demo ticket delivery failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Demo email could not be sent. Check Brevo configuration or try again later." }, { status: 503 });
  }
}
