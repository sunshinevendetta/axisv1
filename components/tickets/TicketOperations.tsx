"use client";

import { useState } from "react";

type Summary = {
  configuration: Record<string, boolean>;
  events?: { id: string; name: string; capacity: number; allocated: number; remaining: number; overCapacity: number; paid: number; admitted: number; pendingDelivery: number }[];
  pending?: { id: string; event: string; sessionId: string; attempts: number; error?: string; inProgress: boolean }[];
  error?: string;
};

export default function TicketOperations() {
  const [secret, setSecret] = useState("");
  const [data, setData] = useState<Summary | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [sessionId, setSessionId] = useState("");

  async function load() {
    const response = await fetch("/api/tickets/admin", { headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" });
    const result = await response.json() as Summary;
    if (result.configuration) setData(result);
    if (!response.ok) throw new Error(result.error || "Could not load ticket operations");
  }

  async function refresh() {
    setBusy(true); setMessage("");
    try { await load(); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Could not connect"); }
    finally { setBusy(false); }
  }

  async function retry(id: string, resend = false) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/tickets/admin", { method: "POST", headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" }, body: JSON.stringify({ ticketId: id, resend }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Delivery pending");
      setMessage("Email sent with the original QR.");
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not connect"); }
    finally { setBusy(false); }
  }

  async function reconcile() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/tickets/admin", { method: "POST", headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" }, body: JSON.stringify({ sessionId: sessionId.trim() }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Could not reconcile payment");
      setMessage("Paid session reconciled. Ticket emails were sent or queued for retry.");
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not connect"); }
    finally { setBusy(false); }
  }

  return <main className="min-h-screen bg-black px-6 py-10 text-white"><div className="mx-auto max-w-2xl space-y-6">
    <a href="/tickets/check-in" className="text-sm underline">AXIS / Staff check-in</a>
    <h1 className="text-3xl">Ticket sales and delivery</h1>
    <p className="text-white/65">Enter your event's staff key to see its sales, admissions and ticket emails.</p>
    <label className="block">Event staff key<input type="password" autoComplete="off" value={secret} onChange={(event) => { setSecret(event.target.value); setData(null); setMessage(""); }} className="mt-2 block w-full rounded border border-white/25 bg-zinc-900 p-3" /></label>
    <button disabled={busy || !secret} onClick={() => void refresh()} className="rounded-full bg-white px-5 py-3 text-black disabled:opacity-40">{busy ? "Working…" : "Refresh status"}</button>
    <p role="status" aria-live="polite">{message}</p>
    {data ? <>
      <div className="rounded-xl border border-white/20 p-5"><h2 className="text-xl">Configuration</h2>{Object.entries(data.configuration).map(([name, ready]) => <p key={name} className="mt-2">{ready ? "Configured" : "Missing"} · {name}</p>)}</div>
      {data.events?.map((event) => <div key={event.id} className="rounded-xl border border-white/20 p-5">
        <h2 className="text-xl">{event.name}</h2>
        <p className="mt-3">{event.paid} paid · {event.admitted} admitted · {event.pendingDelivery} emails pending</p>
        <p className="mt-2">{event.allocated} allocated / {event.capacity} capacity</p>
        {event.overCapacity > 0 ? <p role="alert" className="mt-2 text-amber-200">Capacity exceeded by {event.overCapacity}. Pause sales in Stripe and reconcile these orders.</p> : null}
      </div>)}
      <h2 className="text-xl">Pending emails</h2>
      {!data.pending?.length ? <p className="text-white/60">No pending ticket emails.</p> : null}
      {data.pending?.map((ticket) => <div key={ticket.id} className="rounded-xl border border-white/20 p-5">
        <p className="break-all text-sm">{ticket.id}</p><p className="mt-2 text-sm text-white/60">{ticket.attempts} attempts{ticket.inProgress ? " · Sending" : ""}</p>
        {ticket.error ? <p className="mt-2 text-amber-200">{ticket.error}</p> : null}
        <button disabled={busy || ticket.inProgress} onClick={() => void retry(ticket.id)} className="mt-3 rounded-full border px-4 py-2 disabled:opacity-40">Retry delivery</button>
      </div>)}
      <div className="rounded-xl border border-white/20 p-5"><h2 className="text-xl">Resend an existing ticket</h2>
        <label className="mt-3 block">Ticket ID<input value={ticketId} onChange={(event) => setTicketId(event.target.value)} className="mt-2 block w-full rounded border border-white/25 bg-zinc-900 p-3" /></label>
        <button disabled={busy || !ticketId.trim()} onClick={() => void retry(ticketId.trim(), true)} className="mt-3 rounded-full border px-4 py-2 disabled:opacity-40">Resend original QR</button>
      </div>
      <div className="rounded-xl border border-white/20 p-5"><h2 className="text-xl">Recover a paid Stripe session</h2>
        <p className="mt-2 text-sm text-white/60">Use this if Stripe shows a successful payment but no ticket appears above. The session must be paid and belong to this event.</p>
        <label className="mt-3 block">Checkout Session ID<input value={sessionId} onChange={(event) => setSessionId(event.target.value)} placeholder="cs_live_…" className="mt-2 block w-full rounded border border-white/25 bg-zinc-900 p-3" /></label>
        <button disabled={busy || !sessionId.trim()} onClick={() => void reconcile()} className="mt-3 rounded-full border px-4 py-2 disabled:opacity-40">Reconcile paid session</button>
      </div>
    </> : null}
  </div></main>;
}
