# AXIS tickets

## Buyer flow

Both event pages have one Buy tickets link, with no local attendee form. Stripe collects the buyer's name, email and payment details and allows 1–10 tickets. Each unit includes the mandatory MX$25 AXIS fee; increasing quantity multiplies admission and fee together. Stripe Tax and promotion codes remain disabled under the existing pricing policy.

| Event | Payment Link | Stripe ID | Per ticket |
| --- | --- | --- | --- |
| Posada Casa Luma | https://buy.stripe.com/dRm4grgVE56l76HaKw83C00 | `plink_1UhXyj1hsgx8g6DfJsDPIZ6u` | MX$200 + MX$25 = MX$225 |
| Festival Simbiosis | https://buy.stripe.com/9B600beNw0Q52Qrf0M83C01 | `plink_1UhXys1hsgx8g6DfX7oyK5SR` | MX$150 + MX$25 = MX$175 |

Both Payment Links collect individual names and redirect to `https://www.axis.show/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}`. The GET checkout endpoint also redirects to the appropriate link; POST returns its URL for cached clients. Neither endpoint requires attendee fields, email credentials, storage or a Stripe API key just to open Stripe.

After a verified paid webhook, each purchased admission receives its own permanent, random 256-bit QR token. Buyers get a separate numbered email for each ticket, an inline QR, a downloadable PNG and a ticket-page link. The confirmation page displays persisted tickets even while email delivery is pending. If the webhook has not recorded a purchase and `STRIPE_SECRET_KEY` is configured, the confirmation endpoint retrieves the session directly from Stripe and runs the same idempotent payment validation and issuance. It persists tickets before scheduling email with Next.js `after`, so SMTP does not delay the confirmation response. Webhooks remain required for durable retries and fulfillment when the buyer does not return. Treat Checkout Session IDs and ticket URLs as private bearer credentials.

Only the allowlisted Payment Link IDs, MXN totals, complete/paid status and a PaymentIntent can issue access. Event metadata is optional for an allowlisted link; conflicting event metadata is rejected. Fractional or out-of-range quantities, tax, shipping and discounted totals are rejected. Keep Stripe prices and application event pricing in agreement. Other account purchases are ignored by this webhook unless they reference an existing legacy ticket reservation. Verified successful payment for the same reservation/session can recover an expired reservation; refunds and disputes still prevent access.

## Staged production configuration

The following historical resources and settings were documented for Vercel project `axisv0` (`prj_UiNd5AiryINv6gqdkrSNfzeJHDUv`), team `team_IIXIJHxgjCRaBJ4lzJTuxohA`, and AXIS Stripe account `acct_1UYXGs1hsgx8g6Df`. They must not be assumed to exist on a replacement project:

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

On December 16, `.vercel/project.json` and Vercel domain records identified the active project as `prj_Mz7Y374eK4WA5NcypjaCacOwi2pu`, with both `axis.show` and `www.axis.show` attached. Its production environment listing had neither `STRIPE_WEBHOOK_SECRET` nor `BLOB_STORE_ID` / `BLOB_READ_WRITE_TOKEN`. Its `STRIPE_SECRET_KEY` is marked sensitive and cannot be verified by downloading environment variables; the empty downloaded value does not establish that the deployed key is empty. The old project was inaccessible, and the Stripe connector required reauthentication. The active project's recent logs were accessible but returned no entries. Restore the existing persistent ticket store and webhook configuration on the active project before claiming the incident is resolved. Do not create a replacement empty store without accounting for existing admissions and revocations. Live webhook activation, SMTP delivery and affected orders could not be verified. Local regression tests use a local SMTP sink, not real charges or customer emails.

## December 16 production restoration

The original private `axis-tickets` store was found under the existing team with zero connected projects and reconnected to production project `prj_Mz7Y374eK4WA5NcypjaCacOwi2pu`. Production now has `BLOB_READ_WRITE_TOKEN` and `BLOB_STORE_ID`. Inspection found only a demo state document and no live ticket state.

A temporary, unaliased configuration build verified the deployed Stripe credential without exposing it. It belongs to account `acct_1UkaMR9sihwqfxXA`, named `stripe-sandbox-pink-field`; both live Payment Link lookups returned `resource_missing`. Both the production API key and the alternative `STRIPE_MCP_KEY` resolved to that sandbox account. The repair stopped before creating any webhook or sending mail in that account. The correct live AXIS account must be reconnected and its production credential configured before webhook setup and paid-order recovery can finish. Do not use the sandbox account to replace or recreate the live purchases.

Production deployment `dpl_6Yd1vfdZuizmM2PAVFY72QQQKJ34` was built successfully on Vercel and promoted to `axis.show` on December 16. It was created from an isolated checkout containing only the ticket fixes. Live checks returned HTTP 200 for both event staff dashboards with storage, email and staff configuration enabled; webhook configuration remained disabled/missing. The confirmation page returned HTTP 200 and the checkout route returned the expected HTTP 303 Payment Link redirect. Production SMTP authentication was verified without sending mail. No buyer emails were sent because the live Stripe account was not accessible.

## Live webhook and paid-order recovery

After reconnection, the Stripe connector verified live AXIS account `acct_1UYXGs1hsgx8g6Df` and found exactly two completed, paid Festival Simbiosis orders at MX$175 each, with no refunds or disputes. Both permanent QR tickets were persisted in the original production store. One email was sent once, and Brevo reported a delivered event. For the second order, Stripe, contacts, email and Brevo records did not supply an alternate address. Following the user's explicit instruction to correct the typo automatically, only the domain was changed from `@gmail.con` to `@gmail.com`, retaining the original local part. Its ticket was sent once and Brevo also reported delivered. The original Stripe purchase email and QR token remain unchanged; `deliveryEmail` records the separate user-authorized delivery correction.

Live endpoint `we_1UnQNU1hsgx8g6DfMnj1TZDX` is enabled for the six ticket/refund events, with its signing secret stored as sensitive production `STRIPE_WEBHOOK_SECRET`. The previous endpoint `we_1UhY7j1hsgx8g6DfLnLCprEC` was disabled after switching. Deployment `dpl_DnXxNRbfMXTdoa7bqyC2ThkkG32C` built successfully and was promoted to production. Live staff checks show storage, webhook, email and staff configuration enabled. Both ticket pages return HTTP 200 and display QR images. A signed replay of the delivered paid order returned HTTP 200 without another email attempt.

Recovery exposed an additional Blob bug: compressed private JSON reads returned weak `W/` ETags, while conditional writes required the strong ETag. This prevented delivery leases and other subsequent mutations. Reads now send `Accept-Encoding: identity`, retaining strong ETags without bypassing concurrency checks. `npx tsx scripts/ticket-blob-test.ts` reproduces the compressed gateway behavior and verifies delivery leases plus preservation of concurrent refunds; it blocks all real network access. This test, the existing ticket regression suite, targeted lint, TypeScript checks and the production build passed.

The recipient-correction follow-up deployment `dpl_HZVzt2L2BqGfGqoCifoqpC3v3efZ` also built successfully and was promoted to production. Both actual paid sessions were replayed through the signed production webhook after delivery; both returned HTTP 200, with exactly two original tickets, one delivery attempt each, and zero pending email deliveries. The address-correction regression verifies that duplicate Stripe events still reconcile against the original purchase email while email uses the corrected delivery address.

Normal fulfillment and refunds use verified snapshot webhooks and do not require a runtime Stripe API key. The previously configured runtime API keys still belong to a sandbox account. The optional server-side confirmation/session-recovery fallback requires replacing `STRIPE_SECRET_KEY` with a restricted live key for AXIS; reconnection of the ChatGPT Stripe connector does not export an API key into Vercel. Until that separate credential is configured, recover missed sessions through the live connector or Stripe webhook replays rather than the runtime lookup action.

## Storage and concurrency

On Vercel, all tickets and revocations are stored in private Blob JSON, never `/tmp` or a deployment-local filesystem. Reads bypass the Blob cache. Mutations use conditional ETag writes and bounded retries so simultaneous webhook updates, refunds and door scans cannot overwrite one another. A second simultaneous scan rereads the winning redemption and cannot admit twice. Reads that change nothing do not write the store.

Production, preview and local Blob state use separate prefixes under `axis-tickets/v1/<environment>/`. Live and demo tickets use separate documents. The application rejects live Stripe webhook events outside production and test events in production. Configure sandbox Payment Link IDs and a separate sandbox webhook secret when setting up preview testing; do not copy the production signing secret into previews.

Local development can continue to use the existing `TICKETS_DATA_DIR` absolute directory, with filesystem locking and atomic rename. This fallback is prohibited on Vercel. Existing paid local tickets, if any, must be migrated deliberately before switching their service to Blob; the application does not silently merge stores.

Store callbacks only mutate state. They must never send email or call external APIs because a conditional-write conflict can rerun them. Protect Blob credentials and back up the private ticket data. It contains guest details and bearer tokens.

## Delivery and recovery

Paid entitlements and QR tokens are saved before contacting SMTP. Each email attempt claims a persisted two-minute lease; concurrent deliveries cannot both send that ticket. SMTP runs outside the storage transaction. Successful acceptance records `emailedAt`; failures retain the same token and store the error for retry. A crashed lease can be reclaimed after it expires.

Stripe receives a retryable error if any ticket emails fail. A repeated webhook skips already accepted emails and retries unfinished tickets. If SMTP accepted a message but the process failed before recording it, the buyer can receive the same email again; it still contains the original single-use admission. Stable Message-IDs also identify these retries. Accepted mail is not a guarantee that the recipient inbox accepted or displayed it.

Server-only mail settings: `BREVO_SMTP_HOST`, `BREVO_SMTP_PORT`, `BREVO_SMTP_USER`, `BREVO_SMTP_PASS`, `CUSTOM_FROM`, and `ADMIN_EMAIL`. Production requires TLS. QR attachments are generated in memory. Ticket emails reference the hosted logo directly in HTML; sending never downloads the decorative logo. Connection, SMTP greeting and socket timeouts bound transport stalls.

Open `/tickets/admin` with the appropriate event staff key to inspect configured dependencies, allocations, admissions and pending emails, retry failures, recover a paid Payment Link session that the webhook did not record, or resend a specific paid ticket. Session recovery requires `STRIPE_SECRET_KEY`; normal webhook fulfillment does not. Recovery and requested resends retain the original QR token. The dashboard automatically shows only the event authorized by the key. Cross-event sales data, pending emails, recoveries, resends and scans are denied server-side. Identical keys configured for both events fail closed. Staff credentials stay in component memory and are never stored in browser storage. API responses containing ticket information are private and uncached.

Any refund, including a partial refund, or a dispute revokes the entire order under the existing policy. A refund arriving before the paid event is recorded and prevents later issuance of usable access. Automatic dispute reinstatement is deliberately not performed. Do not create replacement entitlements to retry mail.

## Capacity

The configured venue capacity is 200 per event. The staff dashboard reports allocations and flags over-capacity sales. Reusable Payment Links with adjustable quantities do **not** atomically reserve seats or impose a 200-ticket inventory limit; they limit each order to ten. Monitor sales and pause links in Stripe when needed. Do not represent this as automatic sold-out enforcement. A strict capacity guarantee requires a reservation-based Checkout Session flow and Stripe API credentials; merely limiting completed Payment Link sessions would count orders, not tickets.

## Check-in and demos

Open `/tickets/check-in` and choose the event, or open `/tickets/check-in/posadacasaluma` or `/tickets/check-in/festivalsimbiosis`. Both `axis.show` and `www.axis.show` QR URLs are accepted; arbitrary other origins and wrong-event tickets are rejected. Staff must confirm admission only when the guest enters. Viewing or downloading a QR never consumes it. Used and revoked tickets do not display a usable QR. If storage is unavailable, check-in fails closed and explicitly asks staff to retry.

`/tickets/demo/posadacasaluma` and `/tickets/demo/festivalsimbiosis` require their respective event keys. `/posadademo` remains a Posada demo shortcut. Demo send limits and QR redemption are scoped to the event. Demo messages are marked as demonstrations with no charge and no real admission, and use isolated storage and scanner routes. Sending a demo never creates a live entitlement. Demo deliveries now also persist before SMTP and run outside storage callbacks.

Run `npx tsx scripts/tickets-test.ts` for Payment Link purchases, concurrent duplicate webhooks, API-key-free signature verification, numbered multi-ticket delivery, confirmation lookup, refunds before issuance, expired-reservation recovery, redirect session IDs, optional Payment Link metadata and QR availability before email. It explicitly clears remote storage settings and captures mail locally. This suite, targeted ESLint, TypeScript checking and `npm run build` passed during the December 16 repair.
