import { NextResponse } from "next/server";
import Stripe from "stripe";
import { fulfillTicket, ticketStripe } from "@/src/lib/tickets";

import { withTicketStore } from "@/src/lib/ticket-store";

export const runtime = "nodejs";
export async function POST(request: Request) {
  let event: Stripe.Event;
  try {
    if (!process.env.STRIPE_WEBHOOK_SECRET) throw new Error("Missing webhook secret");
    event = ticketStripe().webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") || "", process.env.STRIPE_WEBHOOK_SECRET);
  } catch { return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 }); }
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      if (session.metadata?.ticket_id) await fulfillTicket(session);
    } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
      const session = event.data.object;
      await withTicketStore((state) => { for (const ticket of state.tickets) if ((ticket.id === session.metadata?.ticket_id || ticket.orderId === session.metadata?.ticket_id) && ticket.status === "reserved" && (!ticket.sessionId || ticket.sessionId === session.id)) ticket.status = "expired"; });
    } else if (event.type === "charge.refunded" || event.type === "charge.dispute.created") {
      const object = event.data.object;
      const intent = typeof object.payment_intent === "string" ? object.payment_intent : object.payment_intent?.id;
      if (intent) await withTicketStore((state) => { if (!state.revokedIntents.includes(intent)) state.revokedIntents.push(intent); for (const ticket of state.tickets) if (ticket.paymentIntent === intent) ticket.status = "revoked"; });
    }
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Ticket webhook failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Ticket processing failed; retry required" }, { status: 500 });
  }
}
