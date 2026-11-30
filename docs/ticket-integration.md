# Ticket integration

## Payment-only issuance and admin demo

Live checkout creates a reservation without a QR token. Only a verified Stripe webhook with `payment_status: paid`, `status: complete`, a PaymentIntent, and matching reservation/event/currency/total can mint the token and send the real ticket. Unpaid, incomplete, failed and expired payments do not issue access.

Open `/posadademo`, enter the existing `TICKETS_STAFF_SECRET`, and enter the client's name and email to send a demonstration through Brevo. The email and ticket page explicitly say DEMO, no charge, and no real event admission. Scan that email QR using the demo scanner on the same page. Demo QRs are single-use and stored under `TICKETS_DATA_DIR/demo/tickets.json`; they never consume event capacity or enter the live store. Real scanners reject demo QRs, and the demo scanner rejects real tickets. Demo sends are limited to ten per ten minutes. The demo requires Brevo and persistent JSON storage, but no Stripe payment or Stripe key.

Posada Casa Luma: MXN 200 admission + 25 AXIS fee = 225. Festival Simbiosis: MXN 150 + 25 = 175. Each event has 200 tickets. Stripe Tax is disabled per merchant instruction. The fee is an item on the AXIS charge; this does not automatically split proceeds or pay the venue.

## Stripe catalog and mandatory fee

Reusable products/prices exist in AXIS live account `acct_1UYXGs1hsgx8g6Df`:

| Item | Product | Price | Amount |
| --- | --- | --- | --- |
| Posada admission | `axis_posada_casa_luma_2026_admission` | `price_1UgXvt1hsgx8g6DfHmXzYtCd` | MX$200 |
| Simbiosis admission | `axis_festival_simbiosis_2026_admission` | `price_1UgXw01hsgx8g6Dfu138Bbgp` | MX$150 |
| Mandatory AXIS fee | `axis_mandatory_ticket_fee_mxn_25` | `price_1UgXw51hsgx8g6DfeeFV2Wnk` | MX$25 |

The event pages have a single Buy tickets link to `GET /api/tickets/checkout?event=...`, with no attendee form. Stripe collects buyer details and allows 1?10 tickets, limited by remaining inventory. Each ticket is one combined line item: MX$225 for Posada or MX$175 for Simbiosis, including the mandatory MX$25 AXIS fee. Combining admission and fee keeps them together when the buyer changes quantity. Prices come from the server event configuration; discounts, promotion codes, Adaptive Pricing and Stripe Tax are disabled.

The server reserves the maximum selectable quantity for 30 minutes to prevent overselling. After verified payment, it issues one distinct QR and email for every purchased ticket and releases the unused allocations. Expiration or asynchronous failure releases the whole reserved group. Refunds and disputes revoke every ticket in the order. Webhook retries reuse each ticket's token and skip already delivered emails.

The previous POST checkout remains compatible with existing single-ticket requests and uses the catalog prices above. Its server-only overrides are `STRIPE_POSADA_ADMISSION_PRICE_ID`, `STRIPE_SIMBIOSIS_ADMISSION_PRICE_ID`, and `STRIPE_AXIS_TICKET_FEE_PRICE_ID`. Direct checkout uses inline prices from `ticketEvents` and works with the selected Stripe environment without catalog overrides.

## Configuration

Configure server-only environment variables in local development and hosting:

- `STRIPE_SECRET_KEY`: restricted Stripe API key with Checkout Sessions write permission and access to the referenced catalog prices. Direct checkout creates inline combined ticket prices; the legacy POST uses the referenced catalog prices.
- `STRIPE_WEBHOOK_SECRET`: signing secret for this environment's webhook endpoint.
- `TICKETS_DATA_DIR`: absolute path to a persistent writable directory for `tickets.json` (e.g. `Z:/spectra/episode/AXIS/data/tickets`).
- `TICKETS_BASE_URL`: public origin, e.g. `https://axis.show` (localhost allowed in development).
- `TICKETS_STAFF_SECRET`: random secret of at least 32 ASCII characters, given only to authorized door staff.
- Existing `BREVO_SMTP_HOST`, `BREVO_SMTP_PORT`, `BREVO_SMTP_USER`, `BREVO_SMTP_PASS`, `CUSTOM_FROM`.

JSON is the source of truth. The application creates its private JSON file on first use. Use a persistent volume on a single host; independent serverless filesystems (including ordinary Vercel Functions) cannot share this state. Do not deploy ticket sales there without routing the ticket service to a persistent host. Back up the JSON file securely: it contains guest contact details and bearer ticket tokens. Never commit it. Use a separate directory and Stripe sandbox for tests. Never place keys in NEXT_PUBLIC variables.

Configure Stripe to send snapshot events to `/api/stripe/webhook`:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.expired`
- `checkout.session.async_payment_failed`
- `charge.refunded`
- `charge.dispute.created`

The endpoint verifies raw-body signatures. Issuance requires a paid session with matching currency, amount, reservation and event. A return-page visit never issues a ticket. Retries acquire a filesystem lock and reuse its token. If SMTP succeeds but the JSON write fails, a retry can send the same ticket again; it never creates a second access entitlement. Any refund (including partial) or dispute revokes admission. Revoked tickets do not replenish capacity automatically.

## Door operation

Open `/tickets/check-in` on an HTTPS phone to choose an event, or go directly to `/tickets/check-in/posadacasaluma` or `/tickets/check-in/festivalsimbiosis`. Each admin scanner is fixed to its event. Enter the staff key and scan the guest's QR. Confirm admission only as the guest enters. A pasted ticket URL/code also works. The staff key stays in memory. QR viewing does not consume access. Atomic file-locked redemption admits only once, including simultaneous scans on two devices. Ticket URLs are bearer credentials: anyone with the QR can present it first.

After verified payment, buyers receive their QR directly in the email body, as `axis-ticket.png`, and through a link to their ticket page. This is the same unique access token across all three formats.

Tickets use cryptographically random 256-bit tokens. JSON reservations reject duplicate ticket IDs or QR tokens. Each buyer's Brevo email includes their own QR, full event date and CDMX time, venue and address, lineup, experience, ticket ID, attendee name, map link, and admission/fee/total breakdown. Webhook retries reuse the original token. The branded table-based email includes both a white-background inline QR and a downloadable PNG, with a plain-text fallback. Never substitute a shared event QR for an individual ticket.

`npx tsx scripts/tickets-test.ts` captures actual MIME emails in a local SMTP sink, decodes two buyers' emailed PNGs with the scanner library, and verifies distinct URLs, recipient addresses, and single-use admission. SMTP connection verification does not prove inbox delivery; check an actual ticket after configuring Stripe in a sandbox.

## Reservations and recovery

The JSON store is locked before reservations, so reserved plus paid/revoked allocations cannot exceed 200. Checkout Sessions expire after 30 minutes; the verified expiration event releases the slot. Pending asynchronous payments keep their reservation until success or failure. Never release based only on a local clock while a Stripe payment may still complete.

If session creation times out or fails, the reservation intentionally remains allocated to avoid overselling after an ambiguous API response. Inspect the reservation ID and Stripe metadata, reconcile any Stripe session, and expire/release only after confirming Stripe cannot accept payment for it. Operational cleanup must not blindly expire old reservations.

## Required launch verification

Use a sandbox and a separate JSON test directory. Verify successful and delayed payment, signed-webhook retries, SMTP failure/retry, expired checkout release, capacity with concurrent purchases, wrong-event rejection, concurrent duplicate scans, refunds, disputes and forged signatures. Check actual QR rendering on a phone and email delivery. Then configure live credentials, the webhook, and a persistent JSON directory. Code compilation alone does not verify live payment or email delivery.


If the process crashes while holding `tickets.lock`, operations fail closed. Stop all ticket processes, verify no writer remains, back up and inspect `tickets.json`, reconcile pending Stripe sessions, then remove the orphan lock directory and restart. Never delete a lock just because it is old. Writes use a same-directory temporary file and atomic rename.

Run automated storage and webhook checks with `npx tsx scripts/tickets-test.ts`.
