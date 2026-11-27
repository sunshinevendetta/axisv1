import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { reserveTicket, redeemTicket, withTicketStore, type StoredTicket } from "../src/lib/ticket-store";
import Stripe from "stripe";
import { createServer } from "node:net";
import { POST as webhook } from "../app/api/stripe/webhook/route";
import { newTicketToken, staffAuthorized } from "../src/lib/tickets";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import { ticketEmail } from "../src/lib/ticket-email";

const directory = await mkdtemp(path.join(tmpdir(), "axis-tickets-test-"));
process.env.TICKETS_DATA_DIR = directory;
process.env.TICKETS_BASE_URL = "https://axis.show";
let deliveries = 0;
let deliveredMessage = "";
const deliveredMessages: string[] = [];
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
        if (line === ".") { data = false; deliveries++; deliveredMessages.push(currentMessage); socket.write("250 queued\r\n"); }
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
  const paidSession = { id: "cs_test_paid", mode: "payment", payment_status: "paid", currency: "mxn", amount_total: 17500, payment_intent: "pi_paid", metadata: { ticket_id: purchase.id, event_id: purchase.event } };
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
  assert(email.html.includes("&lt;script&gt;Guest&lt;/script&gt;"), "guest names must be HTML escaped");
  for (const detail of ["18 de diciembre", "9:00 PM", "Tonalá 145", "The Second Nature", "MX$175.00", purchase.id]) assert(email.text.includes(detail), `email must contain ${detail}`);
  await deliver("charge.refunded", { payment_intent: "pi_paid" });
  assert.equal(await redeemTicket(purchase.token, purchase.event), null, "refund webhook revokes actual paid ticket");
  const reversed = { ...ticket(), event: "festivalsimbiosis" };
  await reserveTicket(reversed, 200);
  await deliver("charge.refunded", { payment_intent: "pi_refunded_first" });
  assert.equal((await deliver("checkout.session.completed", { ...paidSession, id: "cs_refunded_first", payment_intent: "pi_refunded_first", metadata: { ticket_id: reversed.id, event_id: reversed.event } })).status, 200);
  assert.equal(deliveries, 2, "out-of-order refund must prevent QR issuance");
  process.env.TICKETS_STAFF_SECRET = "a".repeat(32);
  assert.equal(staffAuthorized(new Request("http://localhost", { headers: { authorization: `Bearer ${"é".repeat(32)}` } })), false, "Unicode credential mismatch must not throw");
  const results = await Promise.all(Array.from({ length: 25 }, () => reserveTicket(ticket(), 20)));
  assert.equal(results.filter(Boolean).length, 20, "concurrent purchases must never exceed capacity");
  const token = await withTicketStore((state) => { const item = state.tickets.find((ticket) => ticket.event === "posadacasaluma")!; item.status = "paid"; return item.token; });
  assert.equal(await redeemTicket(token, "festivalsimbiosis"), null, "wrong event must not consume ticket");
  const scans = await Promise.all(Array.from({ length: 10 }, () => redeemTicket(token, "posadacasaluma")));
  assert.equal(scans.filter(Boolean).length, 1, "concurrent scans must admit exactly once");
  await withTicketStore((state) => { state.tickets.find((ticket) => ticket.event === "posadacasaluma" && !ticket.usedAt)!.status = "expired"; });
  assert.equal(await reserveTicket(ticket(), 20), true, "expired reservation must release inventory");
  const revoked = await withTicketStore((state) => { const item = state.tickets.find((ticket) => ticket.event === "posadacasaluma" && ticket.status === "reserved")!; item.status = "revoked"; return item.token; });
  assert.equal(await redeemTicket(revoked, "posadacasaluma"), null, "refunded ticket must not admit");
  await assert.rejects(withTicketStore((state) => { state.tickets.length = 0; throw new Error("failed operation"); }));
  const saved = JSON.parse(await readFile(path.join(directory, "tickets.json"), "utf8"));
  assert.equal(saved.tickets.length, 24, "failed operations must leave persisted JSON intact");
  console.log("Passed: signed payment → QR email, duplicate fulfillment, refunds in either order, forged webhooks, unpaid gating, concurrent capacity, single-use scans, wrong event, expiry, rollback, staff authentication.");
} finally {
  await new Promise<void>((resolve) => smtp.close(() => resolve()));
  await rm(directory, { recursive: true, force: true });
}
