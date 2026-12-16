import assert from "node:assert/strict";
import { MockAgent, getGlobalDispatcher, setGlobalDispatcher } from "undici";
import { withTicketStore, type TicketState } from "../src/lib/ticket-store";

// Exercise the real Blob SDK without network access or production credentials.
process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_teststore_fake";
process.env.VERCEL_ENV = "production";
delete process.env.BLOB_STORE_ID;
delete process.env.VERCEL_OIDC_TOKEN;
let state: TicketState = {
  version: 1, revokedIntents: [],
  tickets: [{ id: "ticket", event: "festivalsimbiosis", name: "Guest", email: "guest@example.com", phone: "", status: "paid", createdAt: "2026-12-16T00:00:00.000Z" }],
};
let revision = 1;
let writes = 0;
let conflictNextWrite = false;
const originalDispatcher = getGlobalDispatcher();
const agent = new MockAgent();
agent.disableNetConnect();
setGlobalDispatcher(agent);
const gateway = agent.get(/.*/);
gateway.intercept({ path: /.*/, method: "GET" }).reply((request) => {
  const headers = new Headers(request.headers as HeadersInit);
  const etag = `"version-${revision}"`;
  // Reproduce the production gateway: compression weakens the response ETag.
  return { statusCode: 200, data: JSON.stringify(state), responseOptions: { headers: {
      "Content-Type": "application/json",
      ETag: headers.get("Accept-Encoding") === "identity" ? etag : `W/${etag}`,
  } } };
}).persist();
gateway.intercept({ path: /.*/, method: "PUT" }).reply((request) => {
  const headers = new Headers(request.headers as HeadersInit);
  writes++;
  if (conflictNextWrite) {
    conflictNextWrite = false;
    state.revokedIntents.push("pi-refunded");
    revision++;
  }
  if (headers.get("x-if-match") !== `"version-${revision}"`) {
    return { statusCode: 412, data: JSON.stringify({ error: { code: "precondition_failed", message: "ETag changed" } }) };
  }
  assert.equal(typeof request.body, "string");
  state = JSON.parse(request.body as string) as TicketState;
  revision++;
  return { statusCode: 200, data: JSON.stringify({ url: "https://teststore.private.blob.vercel-storage.com/axis-tickets/v1/production/live.json", pathname: "axis-tickets/v1/production/live.json", etag: `"version-${revision}"`, contentType: "application/json" }) };
}).persist();

try {
  await withTicketStore((current) => {
    current.tickets[0].deliveryLease = { id: "lease", expiresAt: "2026-12-16T01:00:00.000Z" };
  });
  assert.equal(state.tickets[0].deliveryLease?.id, "lease", "email delivery can claim a lease through the private Blob gateway");
  assert.equal(writes, 1, "an unchanged blob must not produce repeated precondition failures");
  conflictNextWrite = true;
  let callbacks = 0;
  await withTicketStore((current) => {
    callbacks++;
    if (current.revokedIntents.includes("pi-refunded")) current.tickets[0].status = "revoked";
    delete current.tickets[0].deliveryLease;
  });
  assert.equal(callbacks, 2, "a real concurrent update reruns the operation against fresh state");
  assert.equal(state.tickets[0].status, "revoked", "retry must preserve the concurrent refund");
  assert(state.revokedIntents.includes("pi-refunded"));
  const beforeRead = writes;
  await withTicketStore((current) => current.tickets.length);
  assert.equal(writes, beforeRead, "read-only lookups do not write");
  console.log("Passed: Blob delivery leases with compressed gateway responses and concurrent refund preservation.");
} finally {
  setGlobalDispatcher(originalDispatcher);
  await agent.close();
}
