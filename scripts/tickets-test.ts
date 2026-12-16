import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { reserveTicket, redeemTicket, withTicketStore, type StoredTicket } from "../src/lib/ticket-store";
import Stripe from "stripe";
import { createServer } from "node:net";
import { POST as webhook } from "../app/api/stripe/webhook/route";
import { fulfillTicket, newTicketToken, staffAuthorized, staffEvent } from "../src/lib/tickets";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import { ticketEmail } from "../src/lib/ticket-email";
import { POST as sendDemo } from "../app/api/posadademo/route";
import { POST as redeemDemo } from "../app/api/posadademo/redeem/route";
import { createAdmissionCheckout, createDirectCheckout, ticketCatalog } from "../src/lib/ticket-checkout";
import { ticketPaymentLinkIds } from "../src/lib/ticket-events";
import { GET as checkoutRedirect, POST as checkoutLink } from "../app/api/tickets/checkout/route";
import { GET as orderStatus } from "../app/api/tickets/order/route";
import { GET as adminStatus, POST as adminDelivery } from "../app/api/tickets/admin/route";
import { POST as scanTicket } from "../app/api/tickets/redeem/route";

// This script is entirely local: never use connected production storage.
delete process.env.BLOB_STORE_ID;
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.VERCEL;
delete process.env.VERCEL_ENV;

const directory = await mkdtemp(path.join(tmpdir(), "axis-tickets-test-"));
process.env.TICKETS_DATA_DIR = directory;
process.env.TICKETS_BASE_URL = "https://axis.show";
let deliveries = 0;
let deliveredMessage = "";
const deliveredMessages: string[] = [];
let rejectNextDelivery = false;
// Local SMTP sink: tests exercise the actual QR attachment and email path
// without sending messages or making Stripe network requests.
const smtp = createServer((socket) => {
  socket.write("220 localhost test SMTP\r\n");
  let input = "";
  let data = false;
  let currentMessage = "";
  socket.on("data", (chunk) => {
    input += chunk.toString();
    while (input.includes("\r\n")) {
      const end = input.indexOf("\r\n");
      const line = input.slice(0, end);
      input = input.slice(end + 2);
      if (data) {
        if (line === ".") {
          data = false;
          if (rejectNextDelivery) { rejectNextDelivery = false; socket.write("451 retry later\r\n"); }
          else { deliveries++; deliveredMessages.push(currentMessage); socket.write("250 queued\r\n"); }
        }
        else { deliveredMessage += `${line}\r\n`; currentMessage += `${line}\r\n`; }
      } else if (line.startsWith("EHLO")) socket.write("250-localhost\r\n250 AUTH PLAIN\r\n");
      else if (line.startsWith("AUTH")) socket.write("235 authenticated\r\n");
      else if (line === "DATA") { data = true; currentMessage = ""; socket.write("354 send message\r\n"); }
      else if (line === "QUIT") socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
});
await new Promise<void>((resolve) => smtp.listen(0, "127.0.0.1", resolve));
const address = smtp.address();
assert(address && typeof address !== "string");
process.env.BREVO_SMTP_HOST = "127.0.0.1";
process.env.BREVO_SMTP_PORT = String(address.port);
process.env.BREVO_SMTP_USER = "test";
process.env.BREVO_SMTP_PASS = "test";
function ticket(): StoredTicket {
  return { id: randomUUID(), event: "posadacasaluma", name: "Test guest", email: "test@example.com", phone: "123456789", token: randomUUID(), status: "reserved", createdAt: new Date().toISOString() };
}
try {
  const requests: URLSearchParams[] = [];
  const checkoutClient = new Stripe("sk_test_checkout_no_network", {
    httpClient: Stripe.createFetchHttpClient(async (_input, init) => {
      requests.push(new URLSearchParams(String(init?.body)));
      return new Response(JSON.stringify({ id: "cs_test_mandatory_fee", object: "checkout.session", url: "https://checkout.stripe.com/test" }), { status: 200, headers: { "Content-Type": "application/json" } });
    }),
  });
  for (const event of ["posadacasaluma", "festivalsimbiosis"] as const) {
    const tamperedInput = { id: randomUUID(), email: "test@example.com", fee: 0, quantity: 0, line_items: [], removeFee: true };
    await createAdmissionCheckout(checkoutClient, event, tamperedInput, "https://axis.show");
    const request = requests.at(-1)!;
    assert.equal(request.get("line_items[0][price]"), ticketCatalog[event].price);
    assert.equal(request.get("line_items[1][price]"), ticketCatalog.fee.price, "every admission must include the catalog fee");
    for (const index of [0, 1]) {
      assert.equal(request.get(`line_items[${index}][quantity]`), "1");
      assert.equal(request.get(`line_items[${index}][adjustable_quantity][enabled]`), "false", "customer cannot change or remove either required item");
    }
    assert.equal(request.get("allow_promotion_codes"), "false");
    assert.equal(request.get("adaptive_pricing[enabled]"), "false");
    assert.equal(request.get("success_url"), "https://axis.show/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}");
    assert(!Array.from(request.keys()).some((key) => /optional_items|discounts|price_data/.test(key)), "fee cannot become optional or be replaced with browser-supplied pricing");
  }
  for (const [event, total] of [["posadacasaluma", 22500], ["festivalsimbiosis", 17500]] as const) {
    await createDirectCheckout(checkoutClient, event, randomUUID(), 10, "https://axis.show");
    const request = requests.at(-1)!;
    assert.equal(request.get("line_items[0][price_data][unit_amount]"), String(total), "per-ticket total includes the mandatory fee");
    assert.equal(request.get("success_url"), "https://axis.show/tickets/confirmation?session_id={CHECKOUT_SESSION_ID}");
    assert.equal(request.get("line_items[0][adjustable_quantity][enabled]"), "true");
    assert.equal(request.get("line_items[0][adjustable_quantity][minimum]"), "1");
    assert.equal(request.get("line_items[0][adjustable_quantity][maximum]"), "10");
    assert.equal(request.get("customer_email"), null, "Stripe collects buyer details directly");
  }
  process.env.STRIPE_SECRET_KEY = "sk_test_placeholder_no_network";
  process.env.STRIPE_WEBHOOK_SECRET = "whsec_test_only";
  const forged = await webhook(new Request("http://localhost/api/stripe/webhook", { method: "POST", body: "{}" }));
  assert.equal(forged.status, 400, "unsigned webhook must be rejected");
  const payload = JSON.stringify({ id: "evt_test", object: "event", type: "checkout.session.completed", data: { object: { id: "cs_test", payment_status: "unpaid", metadata: { ticket_id: randomUUID() } } } });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret: process.env.STRIPE_WEBHOOK_SECRET });
  const unpaid = await webhook(new Request("http://localhost/api/stripe/webhook", { method: "POST", body: payload, headers: { "stripe-signature": signature } }));
  assert.equal(unpaid.status, 200, "valid unpaid webhook is acknowledged without issuing a ticket");
  async function deliver(type: string, object: Record<string, unknown>) {
    const body = JSON.stringify({ id: randomUUID(), object: "event", type, data: { object } });
    const header = stripe.webhooks.generateTestHeaderString({ payload: body, secret: process.env.STRIPE_WEBHOOK_SECRET! });
    return webhook(new Request("http://localhost/api/stripe/webhook", { method: "POST", body, headers: { "stripe-signature": header } }));
  }
  const purchase = { ...ticket(), event: "festivalsimbiosis", token: newTicketToken() };
  await reserveTicket(purchase, 200);
  const paidSession = { id: "cs_test_paid", status: "complete", mode: "payment", payment_status: "paid", currency: "mxn", amount_total: 17500, payment_intent: "pi_paid", metadata: { ticket_id: purchase.id, event_id: purchase.event } };
  assert.equal((await deliver("checkout.session.completed", paidSession)).status, 200);
  assert.equal((await deliver("checkout.session.async_payment_succeeded", paidSession)).status, 200);
  assert.equal(deliveries, 1, "paid webhook retries send one QR email with the same entitlement");
  assert.match(deliveredMessage, /Content-ID: <ticket-qr>/i, "email must include its inline QR image");
  assert.match(deliveredMessage, /image\/png/i, "email QR must be a PNG");
  assert.match(deliveredMessage, /axis-ticket\.png/i, "QR must be available as a named attachment");
  assert.match(purchase.token, /^[a-f0-9]{64}$/);
  const secondBuyer = { ...ticket(), event: "festivalsimbiosis", token: newTicketToken(), name: "Second buyer", email: "second@example.com" };
  await reserveTicket(secondBuyer, 200);
  assert.equal((await deliver("checkout.session.completed", { ...paidSession, id: "cs_second", payment_intent: "pi_second", metadata: { ticket_id: secondBuyer.id, event_id: secondBuyer.event } })).status, 200);
  assert.equal(deliveries, 2, "each buyer receives their own email");
  assert.match(deliveredMessages[0], /To: test@example\.com/i);
  assert.match(deliveredMessages[1], /To: second@example\.com/i);
  function decodeEmailQr(message: string) {
    const part = message.split(/\r\n--/).find((item) => /Content-ID: <ticket-qr>/i.test(item));
    assert(part, "QR attachment must exist in delivered MIME message");
    const buffer = Buffer.from(part.slice(part.indexOf("\r\n\r\n") + 4).replace(/\s/g, ""), "base64");
    const png = PNG.sync.read(buffer);
    return jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data;
  }
  const firstQr = decodeEmailQr(deliveredMessages[0]);
  const secondQr = decodeEmailQr(deliveredMessages[1]);
  assert.equal(firstQr, `https://axis.show/tickets/${purchase.token}`, "emailed QR must decode to first buyer's exact ticket");
  assert.equal(secondQr, `https://axis.show/tickets/${secondBuyer.token}`, "second buyer must receive a scannable QR for their own ticket");
  assert.notEqual(firstQr, secondQr, "different buyers must never share a QR");
  assert.equal(await redeemTicket(secondBuyer.token, "posadacasaluma"), null);
  assert(await redeemTicket(secondBuyer.token, "festivalsimbiosis"), "emailed QR must admit at the matching event");
  assert.equal(await redeemTicket(secondBuyer.token, "festivalsimbiosis"), null, "emailed QR must admit only once");
  await assert.rejects(reserveTicket({ ...ticket(), token: purchase.token }, 200), /Duplicate/);
  const email = ticketEmail({ ...purchase, name: "<script>Guest</script>" }, "festivalsimbiosis", firstQr!, Buffer.alloc(0));
  assert(email.attachments.every((attachment) => "content" in attachment && ! ("path" in attachment)), "sending a ticket must never fetch remote branding assets");
  assert(email.html.includes("&lt;script&gt;Guest&lt;/script&gt;"), "guest names must be HTML escaped");
  for (const detail of ["18 de diciembre", "9:00 PM", "Tonalá 145", "The Second Nature", "MX$175.00", purchase.id]) assert(email.text.includes(detail), `email must contain ${detail}`);
  await deliver("charge.refunded", { payment_intent: "pi_paid" });
  assert.equal(await redeemTicket(purchase.token, purchase.event), null, "refund webhook revokes actual paid ticket");
  const reversed = { ...ticket(), event: "festivalsimbiosis" };
  await reserveTicket(reversed, 200);
  await deliver("charge.refunded", { payment_intent: "pi_refunded_first" });
  assert.equal((await deliver("checkout.session.completed", { ...paidSession, id: "cs_refunded_first", payment_intent: "pi_refunded_first", metadata: { ticket_id: reversed.id, event_id: reversed.event } })).status, 200);
  assert.equal(deliveries, 2, "out-of-order refund must prevent QR issuance");
  process.env.TICKETS_STAFF_SECRET = "c".repeat(32);
  process.env.TICKETS_POSADA_STAFF_SECRET = "a".repeat(32);
  process.env.TICKETS_SIMBIOSIS_STAFF_SECRET = "b".repeat(32);
  const pending = { ...ticket(), event: "festivalsimbiosis", token: undefined };
  await reserveTicket(pending, 200);
  const pendingSession = { ...paidSession, id: "cs_pending", payment_intent: "pi_pending", metadata: { ticket_id: pending.id, event_id: pending.event } };
  assert.equal((await deliver("checkout.session.completed", { ...pendingSession, amount_total: 15000 })).status, 500, "admission payment without the AXIS fee must never issue a QR");
  await deliver("checkout.session.completed", { ...pendingSession, payment_status: "unpaid" });
  await deliver("checkout.session.completed", { ...pendingSession, status: "open" });
  assert.equal(await withTicketStore((state) => state.tickets.find((item) => item.id === pending.id)?.token), undefined, "no token may be issued for unpaid or incomplete checkout");
  assert.equal(deliveries, 2, "unpaid/incomplete checkout must send no QR email");
  await deliver("checkout.session.async_payment_succeeded", pendingSession);
  const issuedToken = await withTicketStore((state) => state.tickets.find((item) => item.id === pending.id)?.token);
  assert(issuedToken && /^[a-f0-9]{64}$/.test(issuedToken), "QR token is created only after confirmed completed payment");
  assert.equal(deliveries, 3);
  const unauthorizedDemo = await sendDemo(new Request("http://localhost/api/posadademo", { method: "POST", body: JSON.stringify({ name: "Demo guest", email: "demo@example.com" }) }));
  assert.equal(unauthorizedDemo.status, 401);
  const demoHeaders = { "Content-Type": "application/json", authorization: `Bearer ${process.env.TICKETS_POSADA_STAFF_SECRET}` };
  const demoResponse = await sendDemo(new Request("http://localhost/api/posadademo", { method: "POST", headers: demoHeaders, body: JSON.stringify({ name: "Demo guest", email: "demo@example.com" }) }));
  assert.equal(demoResponse.status, 200);
  const demo = await demoResponse.json();
  const demoToken = new URL(demo.url).pathname.split("/").pop()!;
  assert.equal(decodeEmailQr(deliveredMessages[3]), demo.url);
  assert.match(deliveredMessages[3], /\[DEMO\]/);
  assert.equal(await redeemTicket(demoToken, "posadacasaluma"), null, "demo QR cannot admit at the real event");
  function demoScan(token: string) { return redeemDemo(new Request("http://localhost/api/posadademo/redeem", { method: "POST", headers: demoHeaders, body: JSON.stringify({ token }) })); }
  assert.equal((await demoScan(issuedToken)).status, 409, "paid real ticket cannot be consumed in demo scanner");
  assert.equal((await demoScan(demoToken)).status, 200);
  assert.equal((await demoScan(demoToken)).status, 409, "demo scans are also single-use");
  const retryPurchase = { ...ticket(), event: "festivalsimbiosis", token: undefined };
  await reserveTicket(retryPurchase, 200);
  const retrySession = { ...paidSession, id: "cs_retry", payment_intent: "pi_retry", metadata: { ticket_id: retryPurchase.id, event_id: retryPurchase.event } };
  await deliver("checkout.session.expired", { id: retrySession.id, metadata: retrySession.metadata });
  rejectNextDelivery = true;
  assert.equal((await deliver("checkout.session.completed", retrySession)).status, 500, "SMTP failures must ask Stripe to retry");
  const retryToken = await withTicketStore((state) => state.tickets.find((item) => item.id === retryPurchase.id)?.token);
  assert(retryToken, "paid entitlement must persist even when email delivery fails");
  assert.equal((await deliver("checkout.session.completed", retrySession)).status, 200);
  assert.equal(decodeEmailQr(deliveredMessages.at(-1)!), `https://axis.show/tickets/${retryToken}`, "email retry must reuse the original paid QR");
  assert.equal(staffAuthorized(new Request("http://localhost", { headers: { authorization: `Bearer ${"é".repeat(32)}` } }), "posadacasaluma"), false, "Unicode credential mismatch must not throw");
  const results = await Promise.all(Array.from({ length: 25 }, () => reserveTicket(ticket(), 20)));
  assert.equal(results.filter(Boolean).length, 20, "concurrent purchases must never exceed capacity");
  const token = await withTicketStore((state) => { const item = state.tickets.find((ticket) => ticket.event === "posadacasaluma")!; item.status = "paid"; return item.token; });
  assert(token);
  assert.equal(await redeemTicket(token, "festivalsimbiosis"), null, "wrong event must not consume ticket");
  const scans = await Promise.all(Array.from({ length: 10 }, () => redeemTicket(token, "posadacasaluma")));
  assert.equal(scans.filter(Boolean).length, 1, "concurrent scans must admit exactly once");
  await withTicketStore((state) => { state.tickets.find((ticket) => ticket.event === "posadacasaluma" && !ticket.usedAt)!.status = "expired"; });
  assert.equal(await reserveTicket(ticket(), 20), true, "expired reservation must release inventory");
  const revoked = await withTicketStore((state) => { const item = state.tickets.find((ticket) => ticket.event === "posadacasaluma" && ticket.status === "reserved")!; item.status = "revoked"; return item.token; });
  assert(revoked);
  assert.equal(await redeemTicket(revoked, "posadacasaluma"), null, "refunded ticket must not admit");
  await assert.rejects(withTicketStore((state) => { state.tickets.length = 0; throw new Error("failed operation"); }));
  const saved = JSON.parse(await readFile(path.join(directory, "tickets.json"), "utf8"));
  assert.equal(saved.tickets.length, 26, "failed operations must leave persisted JSON intact");
  const orderId = randomUUID();
  await withTicketStore((state) => {
    for (let index = 0; index < 3; index++) state.tickets.push({ ...ticket(), id: index === 0 ? orderId : `${orderId}-${index}`, orderId, event: "festivalsimbiosis", token: undefined });
  });
  const groupSession = { ...paidSession, id: "cs_group", payment_intent: "pi_group", amount_total: 35000,
    customer_details: { name: "Group buyer", email: "group@example.com", phone: null },
    metadata: { ticket_id: orderId, event_id: "festivalsimbiosis", ticket_quantity_max: "3" } };
  const beforeGroup = deliveries;
  assert.equal((await deliver("checkout.session.completed", groupSession)).status, 200);
  assert.equal((await deliver("checkout.session.async_payment_succeeded", groupSession)).status, 200);
  assert.equal(deliveries, beforeGroup + 2, "two-ticket order sends exactly two emails even on retry");
  const group = await withTicketStore((state) => state.tickets.filter((item) => item.orderId === orderId));
  assert.equal(group.filter((item) => item.status === "paid").length, 2);
  assert.equal(group[2].status, "expired", "unused inventory is released");
  assert.notEqual(group[0].token, group[1].token, "each admission has its own QR");
  assert.equal(group[0].email, "group@example.com");
  await deliver("charge.refunded", { payment_intent: "pi_group" });
  assert.equal(await redeemTicket(group[0].token!, "festivalsimbiosis"), null);
  assert.equal(await redeemTicket(group[1].token!, "festivalsimbiosis"), null);
  const expiringId = randomUUID();
  await withTicketStore((state) => { for (let index = 0; index < 2; index++) state.tickets.push({ ...ticket(), id: index === 0 ? expiringId : `${expiringId}-${index}`, orderId: expiringId }); });
  await deliver("checkout.session.expired", { id: "cs_expired_group", metadata: { ticket_id: expiringId } });
  assert(await withTicketStore((state) => state.tickets.filter((item) => item.orderId === expiringId).every((item) => item.status === "expired")));
  for (const event of ["posadacasaluma", "festivalsimbiosis"]) {
    assert.equal((await checkoutRedirect(new Request(`https://axis.show/api/tickets/checkout?event=${event}`))).status, 303);
    assert.equal((await checkoutLink(new Request("https://axis.show/api/tickets/checkout", { method: "POST", body: JSON.stringify({ event }) }))).status, 200, "opening Stripe does not require a local attendee form");
  }
  const linkSession = { ...paidSession, id: `cs_live_${"a".repeat(40)}`, payment_intent: "pi_payment_link", amount_total: 52500,
    amount_subtotal: 52500, payment_link: ticketPaymentLinkIds.festivalsimbiosis,
    customer_details: { name: null, individual_name: "Payment Link Buyer", email: "link@example.com", phone: null },
    total_details: { amount_discount: 0, amount_tax: 0, amount_shipping: 0 },
    metadata: { event_id: "festivalsimbiosis", source: "axis_event_page" } };
  const beforeLink = deliveries;
  delete process.env.STRIPE_SECRET_KEY;
  assert.equal((await deliver("checkout.session.completed", { ...linkSession, amount_total: 52501 })).status, 500, "incorrect totals cannot mint tickets");
  assert.equal((await deliver("checkout.session.completed", { ...linkSession, metadata: { event_id: "posadacasaluma" } })).status, 500, "conflicting event metadata must be rejected");
  const issuedIds = await fulfillTicket({ ...linkSession, metadata: {} } as unknown as Stripe.Checkout.Session, { deliver: false });
  assert.equal(issuedIds.length, 3, "the allowlisted Payment Link identifies the event even without optional metadata");
  assert.equal(deliveries, beforeLink, "confirmation recovery persists QR tickets without waiting for SMTP");
  await withTicketStore((state) => {
    state.tickets.find((item) => item.id === issuedIds[0])!.deliveryEmail = "corrected-link@example.com";
  });
  const readyBeforeEmail = await (await orderStatus(new Request(`https://axis.show/api/tickets/order?session_id=${linkSession.id}`))).json();
  assert.equal(readyBeforeEmail.status, "paid");
  assert(readyBeforeEmail.tickets.every((item: { emailSent: boolean }) => !item.emailSent));
  await Promise.all([deliver("checkout.session.completed", linkSession), deliver("checkout.session.async_payment_succeeded", linkSession)]);
  assert.equal((await deliver("checkout.session.completed", linkSession)).status, 200);
  assert.equal(deliveries, beforeLink + 3, "concurrent webhook retries deliver exactly three tickets without requiring an API key");
  assert(deliveredMessages.slice(beforeLink).some((message) => /To: corrected-link@example\.com/i.test(message)), "confirmed address corrections are used for delivery without changing the Stripe purchase address");
  const linkTickets = await withTicketStore((state) => state.tickets.filter((item) => item.sessionId === linkSession.id));
  assert.equal(linkTickets.length, 3);
  assert.equal(new Set(linkTickets.map((item) => item.token)).size, 3);
  assert(linkTickets.every((item) => item.name === "Payment Link Buyer" && item.email === "link@example.com" && item.emailedAt));
  const response = await orderStatus(new Request(`https://axis.show/api/tickets/order?session_id=${linkSession.id}`));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).tickets.length, 3, "confirmation returns only webhook-verified admissions");
  assert.equal((await orderStatus(new Request(`https://axis.show/api/tickets/order?session_id=cs_live_${"b".repeat(40)}`))).status, 202);
  await deliver("charge.refunded", { payment_intent: "pi_payment_link" });
  assert.equal((await (await orderStatus(new Request(`https://axis.show/api/tickets/order?session_id=${linkSession.id}`))).json()).status, "revoked");
  assert.equal(await redeemTicket(linkTickets[0].token!, "festivalsimbiosis"), null);
  const refundedLinkSession = { ...linkSession, id: `cs_live_${"c".repeat(40)}`, payment_intent: "pi_link_reversed" };
  await deliver("charge.refunded", { payment_intent: "pi_link_reversed" });
  const beforeReversedLink = deliveries;
  assert.equal((await deliver("checkout.session.completed", refundedLinkSession)).status, 200);
  assert.equal(deliveries, beforeReversedLink, "out-of-order refunds suppress Payment Link ticket emails");
  const festivalHeaders = { "Content-Type": "application/json", authorization: `Bearer ${process.env.TICKETS_SIMBIOSIS_STAFF_SECRET}` };
  const posadaRequest = new Request("https://axis.show", { headers: demoHeaders });
  const festivalRequest = new Request("https://axis.show", { headers: festivalHeaders });
  assert.equal(staffEvent(posadaRequest), "posadacasaluma");
  assert.equal(staffEvent(festivalRequest), "festivalsimbiosis");
  assert.equal(staffAuthorized(posadaRequest, "festivalsimbiosis"), false);
  assert.equal(staffAuthorized(festivalRequest, "posadacasaluma"), false);
  assert.equal(staffEvent(new Request("https://axis.show", { headers: { authorization: `Bearer ${process.env.TICKETS_STAFF_SECRET}` } })), null, "the retired shared key has no access");
  const posadaDashboard = await (await adminStatus(new Request("https://axis.show/api/tickets/admin", { headers: demoHeaders }))).json();
  assert.equal(posadaDashboard.events.length, 1);
  assert.equal(posadaDashboard.events[0].id, "posadacasaluma");
  assert(posadaDashboard.pending.every((item: { event: string }) => item.event === "posadacasaluma"));
  const festivalDashboard = await (await adminStatus(new Request("https://axis.show/api/tickets/admin", { headers: festivalHeaders }))).json();
  assert.equal(festivalDashboard.events.length, 1);
  assert.equal(festivalDashboard.events[0].id, "festivalsimbiosis");
  assert.equal((await adminDelivery(new Request("https://axis.show/api/tickets/admin", { method: "POST", headers: demoHeaders, body: JSON.stringify({ ticketId: pending.id, resend: true }) }))).status, 404, "Posada cannot resend a Simbiosis ticket");
  assert.equal((await scanTicket(new Request("https://axis.show/api/tickets/redeem", { method: "POST", headers: demoHeaders, body: JSON.stringify({ event: "festivalsimbiosis", token: issuedToken }) }))).status, 401);
  assert.equal((await scanTicket(new Request("https://axis.show/api/tickets/redeem", { method: "POST", headers: festivalHeaders, body: JSON.stringify({ event: "posadacasaluma", token: "a".repeat(64) }) }))).status, 401);
  assert.equal((await sendDemo(new Request("https://axis.show/api/posadademo", { method: "POST", headers: festivalHeaders, body: JSON.stringify({ event: "posadacasaluma", name: "Guest", email: "demo@example.com" }) }))).status, 401);
  const festivalDemo = await sendDemo(new Request("https://axis.show/api/posadademo", { method: "POST", headers: festivalHeaders, body: JSON.stringify({ event: "festivalsimbiosis", name: "Guest", email: "demo@example.com" }) }));
  assert.equal(festivalDemo.status, 200);
  const festivalDemoToken = new URL((await festivalDemo.json()).url).pathname.split("/").pop()!;
  assert.equal((await redeemDemo(new Request("https://axis.show/api/posadademo/redeem", { method: "POST", headers: demoHeaders, body: JSON.stringify({ event: "posadacasaluma", token: festivalDemoToken }) }))).status, 409);
  assert.equal((await redeemDemo(new Request("https://axis.show/api/posadademo/redeem", { method: "POST", headers: festivalHeaders, body: JSON.stringify({ event: "festivalsimbiosis", token: festivalDemoToken }) }))).status, 200);
  process.env.TICKETS_SIMBIOSIS_STAFF_SECRET = process.env.TICKETS_POSADA_STAFF_SECRET;
  assert.equal(staffEvent(posadaRequest), null, "duplicate event keys fail closed");
  process.env.TICKETS_SIMBIOSIS_STAFF_SECRET = "b".repeat(32);
  console.log("Passed: payment-only QR minting, Payment Link fulfillment, event-isolated staff keys, demos, concurrent idempotency, SMTP retry, refunds and single-use admission.");
} finally {
  await new Promise<void>((resolve) => smtp.close(() => resolve()));
  await rm(directory, { recursive: true, force: true });
}
