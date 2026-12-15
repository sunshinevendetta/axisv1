# AXIS tickets

## Buyer flow

Both event pages have one Buy tickets link, with no local attendee form. Stripe collects the buyer's name, email and payment details and allows 1–10 tickets. Each unit includes the mandatory MX$25 AXIS fee; increasing quantity multiplies admission and fee together. Stripe Tax and promotion codes remain disabled under the existing pricing policy.

| Event | Payment Link | Stripe ID | Per ticket |
| --- | --- | --- | --- |
| Posada Casa Luma | https://buy.stripe.com/dRm4grgVE56l76HaKw83C00 | `plink_1UhXyj1hsgx8g6DfJsDPIZ6u` | MX$200 + MX$25 = MX$225 |
| Festival Simbiosis | https://buy.stripe.com/9B600beNw0Q52Qrf0M83C01 | `plink_1UhXys1hsgx8g6DfX7oyK5SR` | MX$150 + MX$25 = MX$175 |

Both Payment Links collect individual names and redirect to `https://www.axis.show/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}`. The GET checkout endpoint also redirects to the appropriate link; POST returns its URL for cached clients. Neither endpoint requires attendee fields, email credentials, storage or a Stripe API key just to open Stripe.

After a verified paid webhook, each purchased admission receives its own permanent, random 256-bit QR token. Buyers get a separate numbered email for each ticket, an inline QR, a downloadable PNG and a ticket-page link. The confirmation page also displays the purchased tickets once the webhook has persisted them, including while email delivery is pending. Return-page visits never create tickets. Treat Checkout Session IDs and ticket URLs as private bearer credentials.

Only the allowlisted Payment Link IDs, expected event metadata, MXN totals, complete/paid status and a PaymentIntent can issue access. Fractional or out-of-range quantities, tax, shipping and discounted totals are rejected. Keep Stripe prices and application event pricing in agreement. Other account purchases are ignored by this webhook unless they reference an existing legacy ticket reservation.

## Staged production configuration

The following resources and settings have been created for Vercel project `axisv0` (`prj_UiNd5AiryINv6gqdkrSNfzeJHDUv`), team `team_IIXIJHxgjCRaBJ4lzJTuxohA`, and AXIS Stripe account `acct_1UYXGs1hsgx8g6Df`:

- Private Vercel Blob store `axis-tickets`, ID `store_NA37SP5MO0mWqKJo`, region `cle1`, connected to the project.
- `BLOB_STORE_ID` and the store's server-only `BLOB_READ_WRITE_TOKEN`.
- Production `STRIPE_WEBHOOK_SECRET`, stored as a sensitive environment variable.
- Production `TICKETS_POSADA_STAFF_SECRET` and `TICKETS_SIMBIOSIS_STAFF_SECRET`: independently generated event keys, stored as sensitive variables. Local copies are in the ignored `.env` file. The old `TICKETS_STAFF_SECRET` is ignored; there is no shared master-key fallback.
- Production `TICKETS_BASE_URL=https://www.axis.show`.
- Existing production Brevo SMTP configuration is retained.
- Stripe webhook `we_1UhY7j1hsgx8g6DfLnLCprEC`, URL `https://www.axis.show/api/stripe/webhook`, **staged disabled until this code is deployed**.

No runtime Stripe API key is required for this flow: snapshot webhook signatures are verified with the webhook signing secret. The previous catalog/session helper functions remain available for separate reservation workflows and require an API key when invoked.

Subscribed events:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`
- `checkout.session.expired`
- `charge.refunded`
- `charge.dispute.created`

Do not enable the staged webhook while the old implementation is deployed: it ignores Payment Link purchases. After deployment containing these changes, enable this endpoint in Stripe. If any purchases occurred before activation, use the event-scoped staff dashboard's **Recover a paid Stripe session** action with each Checkout Session ID; it retrieves the session from Stripe, verifies that it is paid and belongs to the selected event, and runs the same idempotent fulfillment path. Alternatively, resend the signed Checkout events from Stripe Workbench after activation. Enabling a previously disabled endpoint does not itself backfill those purchases.

This implementation has not been built, typechecked, linted, or executed after these changes, per the user's instruction to skip checks. Configuration presence is not proof of inbox delivery or working live payments. No test charges or test emails were sent.

## Storage and concurrency

On Vercel, all tickets and revocations are stored in private Blob JSON, never `/tmp` or a deployment-local filesystem. Reads bypass the Blob cache. Mutations use conditional ETag writes and bounded retries so simultaneous webhook updates, refunds and door scans cannot overwrite one another. A second simultaneous scan rereads the winning redemption and cannot admit twice. Reads that change nothing do not write the store.

Production, preview and local Blob state use separate prefixes under `axis-tickets/v1/<environment>/`. Live and demo tickets use separate documents. The application rejects live Stripe webhook events outside production and test events in production. Configure sandbox Payment Link IDs and a separate sandbox webhook secret when setting up preview testing; do not copy the production signing secret into previews.

Local development can continue to use the existing `TICKETS_DATA_DIR` absolute directory, with filesystem locking and atomic rename. This fallback is prohibited on Vercel. Existing paid local tickets, if any, must be migrated deliberately before switching their service to Blob; the application does not silently merge stores.

Store callbacks only mutate state. They must never send email or call external APIs because a conditional-write conflict can rerun them. Protect Blob credentials and back up the private ticket data. It contains guest details and bearer tokens.

## Delivery and recovery

Paid entitlements and QR tokens are saved before contacting SMTP. Each email attempt claims a persisted two-minute lease; concurrent deliveries cannot both send that ticket. SMTP runs outside the storage transaction. Successful acceptance records `emailedAt`; failures retain the same token and store the error for retry. A crashed lease can be reclaimed after it expires.

Stripe receives a retryable error if any ticket emails fail. A repeated webhook skips already accepted emails and retries unfinished tickets. If SMTP accepted a message but the process failed before recording it, the buyer can receive the same email again; it still contains the original single-use admission. Stable Message-IDs also identify these retries. Accepted mail is not a guarantee that the recipient inbox accepted or displayed it.

Server-only mail settings: `BREVO_SMTP_HOST`, `BREVO_SMTP_PORT`, `BREVO_SMTP_USER`, `BREVO_SMTP_PASS`, `CUSTOM_FROM`, and `ADMIN_EMAIL`. Production requires TLS. The logo is explicitly included in server bundles for fulfillment, demo and staff resend routes.

Open `/tickets/admin` with the appropriate event staff key to inspect configured dependencies, allocations, admissions and pending emails, retry failures, recover a paid Payment Link session that the webhook did not record, or resend a specific paid ticket. Session recovery requires `STRIPE_SECRET_KEY`; normal webhook fulfillment does not. Recovery and requested resends retain the original QR token. The dashboard automatically shows only the event authorized by the key. Cross-event sales data, pending emails, recoveries, resends and scans are denied server-side. Identical keys configured for both events fail closed. Staff credentials stay in component memory and are never stored in browser storage. API responses containing ticket information are private and uncached.

Any refund, including a partial refund, or a dispute revokes the entire order under the existing policy. A refund arriving before the paid event is recorded and prevents later issuance of usable access. Automatic dispute reinstatement is deliberately not performed. Do not create replacement entitlements to retry mail.

## Capacity

The configured venue capacity is 200 per event. The staff dashboard reports allocations and flags over-capacity sales. Reusable Payment Links with adjustable quantities do **not** atomically reserve seats or impose a 200-ticket inventory limit; they limit each order to ten. Monitor sales and pause links in Stripe when needed. Do not represent this as automatic sold-out enforcement. A strict capacity guarantee requires a reservation-based Checkout Session flow and Stripe API credentials; merely limiting completed Payment Link sessions would count orders, not tickets.

## Check-in and demos

Open `/tickets/check-in` and choose the event, or open `/tickets/check-in/posadacasaluma` or `/tickets/check-in/festivalsimbiosis`. Both `axis.show` and `www.axis.show` QR URLs are accepted; arbitrary other origins and wrong-event tickets are rejected. Staff must confirm admission only when the guest enters. Viewing or downloading a QR never consumes it. Used and revoked tickets do not display a usable QR. If storage is unavailable, check-in fails closed and explicitly asks staff to retry.

`/tickets/demo/posadacasaluma` and `/tickets/demo/festivalsimbiosis` require their respective event keys. `/posadademo` remains a Posada demo shortcut. Demo send limits and QR redemption are scoped to the event. Demo messages are marked as demonstrations with no charge and no real admission, and use isolated storage and scanner routes. Sending a demo never creates a live entitlement. Demo deliveries now also persist before SMTP and run outside storage callbacks.

The local regression script `npx tsx scripts/tickets-test.ts` has been extended for Payment Link purchases, concurrent duplicate webhooks, API-key-free signature verification, numbered multi-ticket delivery, confirmation lookup and refunds before issuance. It explicitly clears remote storage settings and captures mail locally. These additions are **not run** under the current no-checks instruction.
