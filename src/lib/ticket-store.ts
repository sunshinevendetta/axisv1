import { mkdir, open, readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

export type StoredTicket = {
  id: string; event: string; email: string; name: string; phone: string;
  // Keep the Stripe checkout address immutable for order reconciliation.
  // Staff-confirmed corrections change delivery only, never the entitlement.
  deliveryEmail?: string;
  token?: string; sessionId?: string; paymentIntent?: string; orderId?: string;
  ordinal?: number; orderQuantity?: number;
  status: "reserved" | "paid" | "expired" | "revoked" | "demo";
  usedAt?: string; emailedAt?: string; createdAt: string;
  deliveryAttempts?: number; deliveryError?: string;
  deliveryLease?: { id: string; expiresAt: string };
};
export type TicketState = { version: 1; tickets: StoredTicket[]; revokedIntents: string[] };

export async function reserveTicket(ticket: StoredTicket, capacity: number) {
  return withTicketStore((state) => {
    if (state.tickets.some((item) => item.id === ticket.id || (ticket.token && item.token === ticket.token))) {
      throw new Error("Duplicate ticket ID or QR token");
    }
    if (state.tickets.filter((item) => item.event === ticket.event && item.status !== "expired").length >= capacity) return false;
    state.tickets.push(ticket);
    return true;
  });
}

export async function redeemTicket(token: string, event: string) {
  return withTicketStore((state) => {
    const ticket = state.tickets.find((item) => item.token === token && item.event === event);
    if (!ticket || ticket.status !== "paid" || ticket.usedAt) return null;
    ticket.usedAt = new Date().toISOString();
    return { name: ticket.name };
  });
}

// Vercel uses private Blob with conditional writes. Local development can use
// a persistent directory; an ephemeral serverless filesystem is never used.
export function ticketStorageConfigured() {
  return !!(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN || (!process.env.VERCEL && process.env.TICKETS_DATA_DIR && path.isAbsolute(process.env.TICKETS_DATA_DIR)));
}

function blobPath(namespace: "live" | "demo") {
  // Production must never share ticket state with preview or local development.
  const environment = process.env.VERCEL_ENV || "development";
  return `axis-tickets/v1/${environment}/${namespace}.json`;
}

function emptyState(): TicketState { return { version: 1, tickets: [], revokedIntents: [] }; }

function validateState(value: TicketState) {
  if (value.version !== 1 || !Array.isArray(value.tickets) || !Array.isArray(value.revokedIntents)) throw new Error("Invalid ticket store");
  return value;
}

async function readBlobState(namespace: "live" | "demo") {
  // Compressed responses carry weak W/ ETags, which cannot satisfy ifMatch.
  // Request the original representation so leases, refunds and scans can use
  // its strong ETag without weakening optimistic concurrency protection.
  const result = await get(blobPath(namespace), {
    access: "private", useCache: false, headers: { "Accept-Encoding": "identity" },
  });
  if (!result) return { state: emptyState(), etag: undefined };
  if (!result.stream || result.statusCode !== 200) throw new Error("Ticket storage unavailable");
  const state = validateState(await new Response(result.stream).json() as TicketState);
  return { state, etag: result.blob.etag };
}

// Callbacks may run again after an optimistic-write conflict. They must only
// mutate state: never send mail, call Stripe, or perform other external effects.
export async function withTicketStore<T>(operation: (state: TicketState) => T | Promise<T>, namespace: "live" | "demo" = "live"): Promise<T> {
  if (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const { state, etag } = await readBlobState(namespace);
      const before = JSON.stringify(state);
      const result = await operation(state);
      const content = JSON.stringify(state);
      if (content === before) return result;
      try {
        await put(blobPath(namespace), content, {
          access: "private", contentType: "application/json", addRandomSuffix: false,
          allowOverwrite: !!etag, ...(etag ? { ifMatch: etag } : {}),
        });
        return result;
      } catch (error) {
        // The first concurrent writer creates the object without overwrite;
        // losers reread it, just as they do for an ETag conflict.
        const creationConflict = !etag && error instanceof Error && /already exists|pathname.*conflict/i.test(error.message);
        if (!(error instanceof BlobPreconditionFailedError) && !creationConflict) throw error;
        await delay(Math.min(25 * 2 ** attempt, 500) + Math.random() * 50);
      }
    }
    throw new Error("Ticket storage busy; retry required");
  }
  if (process.env.VERCEL) throw new Error("Connect a private Vercel Blob store for ticket storage");
  return withFileTicketStore(operation, namespace);
}

async function withFileTicketStore<T>(operation: (state: TicketState) => T | Promise<T>, namespace: "live" | "demo"): Promise<T> {
  const root = process.env.TICKETS_DATA_DIR;
  if (!root || !path.isAbsolute(root)) throw new Error("Set TICKETS_DATA_DIR to an absolute persistent directory");
  const directory = namespace === "demo" ? path.join(root, "demo") : root;
  await mkdir(directory, { recursive: true });
  const lock = path.join(directory, "tickets.lock");
  const filename = path.join(directory, "tickets.json");
  const deadline = Date.now() + 20000;
  while (true) {
    try { await mkdir(lock); break; }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      if (Date.now() >= deadline) throw new Error("Ticket store busy; retry required");
      await delay(50);
    }
  }
  const temporary = path.join(directory, `tickets-${randomUUID()}.tmp`);
  try {
    let state: TicketState;
    try { state = JSON.parse(await readFile(filename, "utf8")); }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      state = { version: 1, tickets: [], revokedIntents: [] };
    }
    validateState(state);
    const before = JSON.stringify(state);
    const result = await operation(state);
    if (JSON.stringify(state) === before) return result;
    const file = await open(temporary, "wx", 0o600);
    try { await file.writeFile(JSON.stringify(state, null, 2)); await file.sync(); }
    finally { await file.close(); }
    await rename(temporary, filename);
    return result;
  } finally {
    await rm(temporary, { force: true });
    await rm(lock, { recursive: true });
  }
}
