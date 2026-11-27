import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { newTicketToken, sendTicketMail, staffAuthorized, ticketOrigin } from "@/src/lib/tickets";
import { withTicketStore, type StoredTicket } from "@/src/lib/ticket-store";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!staffAuthorized(request)) return NextResponse.json({ error: "Staff key required" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || body.name.trim().length < 2 || body.name.length > 150 || typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return NextResponse.json({ error: "Enter a valid name and email" }, { status: 400 });
  try {
    const url = await withTicketStore(async (state) => {
      if (state.tickets.filter((item) => Date.parse(item.createdAt) > Date.now() - 600000).length >= 10) throw new Error("Demo send limit reached. Try again in 10 minutes.");
      let token: string;
      do { token = newTicketToken(); } while (state.tickets.some((item) => item.token === token));
      const ticket: StoredTicket = { id: randomUUID(), event: "posadacasaluma", name: body.name.trim(), email: body.email.trim().toLowerCase(), phone: "", token, status: "demo", createdAt: new Date().toISOString() };
      const url = `${ticketOrigin()}/posadademo/ticket/${token}`;
      await sendTicketMail(ticket, "posadacasaluma", url, true);
      ticket.emailedAt = new Date().toISOString();
      state.tickets.push(ticket);
      return url;
    }, "demo");
    return NextResponse.json({ sent: true, url, demo: true });
  } catch (error) {
    console.error("Demo ticket delivery failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Demo email could not be sent. Check Brevo configuration or try again later." }, { status: 503 });
  }
}
