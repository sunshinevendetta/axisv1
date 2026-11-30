import { mkdir, open, readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

export type StoredTicket = {
  id: string; event: string; email: string; name: string; phone: string;
  token?: string; sessionId?: string; paymentIntent?: string; orderId?: string;
  status: "reserved" | "paid" | "expired" | "revoked" | "demo";
  usedAt?: string; emailedAt?: string; createdAt: string;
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

// Every read-modify-write shares an OS-level lock. Never use a /tmp directory
// or independent serverless disks for this store.
export async function withTicketStore<T>(operation: (state: TicketState) => T | Promise<T>, namespace: "live" | "demo" = "live"): Promise<T> {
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
    if (state.version !== 1 || !Array.isArray(state.tickets) || !Array.isArray(state.revokedIntents)) throw new Error("Invalid ticket store");
    const result = await operation(state);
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
