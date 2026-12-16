import { randomBytes } from "node:crypto";
import type Stripe from "stripe";
import { ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";

export function createDirectCheckout(stripe: Stripe, event: TicketEvent, id: string, maximum: number, origin: string) {
  const details = ticketEvents[event];
  return stripe.checkout.sessions.create({
    mode: "payment",
    integration_identifier: `axis_tickets_${Array.from(randomBytes(8), (byte) => String.fromCharCode(97 + byte % 26)).join("")}`,
    line_items: [{
      price_data: { currency: "mxn", unit_amount: details.admission + details.fee, product_data: { name: `${details.name} — ticket`, description: "Includes MX$25 AXIS fee per ticket" } },
      quantity: 1, adjustable_quantity: { enabled: true, minimum: 1, maximum },
    }],
    metadata: { ticket_id: id, event_id: event, ticket_quantity_max: String(maximum) },
    allow_promotion_codes: false,
    adaptive_pricing: { enabled: false },
    automatic_tax: { enabled: false },
    payment_intent_data: { metadata: { ticket_id: id, event_id: event } },
    expires_at: Math.floor(Date.now() / 1000) + 1800,
    success_url: `${origin}/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${origin}/${event}`,
  }, { idempotencyKey: `ticket-${id}` });
}

// Reusable prices created in the AXIS live account. Sandbox deployments must
// provide their own price IDs through the server-only overrides below.
export const ticketCatalog = {
  posadacasaluma: { product: "axis_posada_casa_luma_2026_admission", price: "price_1UgXvt1hsgx8g6DfHmXzYtCd" },
  festivalsimbiosis: { product: "axis_festival_simbiosis_2026_admission", price: "price_1UgXw01hsgx8g6Dfu138Bbgp" },
  fee: { product: "axis_mandatory_ticket_fee_mxn_25", price: "price_1UgXw51hsgx8g6DfeeFV2Wnk" },
} as const;

export function createAdmissionCheckout(stripe: Stripe, event: TicketEvent, reservation: { id: string; email: string }, origin: string) {
  const admissionPrice = (event === "posadacasaluma" ? process.env.STRIPE_POSADA_ADMISSION_PRICE_ID : process.env.STRIPE_SIMBIOSIS_ADMISSION_PRICE_ID) || ticketCatalog[event].price;
  const feePrice = process.env.STRIPE_AXIS_TICKET_FEE_PRICE_ID || ticketCatalog.fee.price;
  return stripe.checkout.sessions.create({
    mode: "payment", customer_email: reservation.email,
    integration_identifier: `axis_tickets_${Array.from(randomBytes(8), (byte) => String.fromCharCode(97 + byte % 26)).join("")}`,
    // Required line items, both fixed at one. Never accept prices, optional
    // items, quantities, discounts, or fee flags from the browser.
    line_items: [
      { price: admissionPrice, quantity: 1, adjustable_quantity: { enabled: false } },
      { price: feePrice, quantity: 1, adjustable_quantity: { enabled: false } },
    ],
    allow_promotion_codes: false,
    adaptive_pricing: { enabled: false },
    automatic_tax: { enabled: false },
    metadata: { ticket_id: reservation.id, event_id: event },
    payment_intent_data: { metadata: { ticket_id: reservation.id, event_id: event } },
    expires_at: Math.floor(Date.now() / 1000) + 1800,
    success_url: `${origin}/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${origin}/${event}`,
  }, { idempotencyKey: `ticket-${reservation.id}` });
}
