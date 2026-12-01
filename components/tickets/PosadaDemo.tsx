"use client";

import { useState, type FormEvent } from "react";
import TicketScanner from "@/components/tickets/TicketScanner";
import { ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";

export default function PosadaDemo({ event: eventId = "posadacasaluma" }: { event?: TicketEvent }) {
  const [secret, setSecret] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setMessage(""); setUrl("");
    try {
      const response = await fetch("/api/posadademo", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` }, body: JSON.stringify({ event: eventId, name, email }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Demo email failed");
      setUrl(data.url); setMessage(`Demo QR sent to ${email}. Open the email and scan it below.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Demo email failed"); }
    finally { setBusy(false); }
  }
  return <div className="min-h-screen bg-black text-white">
    <section className="mx-auto max-w-lg space-y-5 px-6 pt-10">
      <p className="text-sm uppercase tracking-widest text-amber-300">AXIS / Admin demonstration</p>
      <h1 className="text-3xl">{ticketEvents[eventId].name} demo</h1>
      <p>Send a sample QR ticket through Brevo, then demonstrate a single-use entry scan. Demo tickets are clearly labeled and cannot enter the real event. No payment is taken.</p>
      <form onSubmit={send} className="space-y-4">
        <label className="block">Staff key<input required type="password" autoComplete="off" value={secret} onChange={(e) => setSecret(e.target.value)} className="block w-full rounded border bg-zinc-900 p-3" /></label>
        <label className="block">Guest name<input required minLength={2} maxLength={150} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="block w-full rounded border bg-zinc-900 p-3" /></label>
        <label className="block">Send demo to<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="block w-full rounded border bg-zinc-900 p-3" /></label>
        <button disabled={busy} className="rounded bg-amber-300 px-5 py-3 text-black disabled:opacity-40">{busy ? "Sending demo…" : "Send demo QR email"}</button>
      </form>
      <p role="status">{message}</p>
      {url ? <a href={url} target="_blank" rel="noreferrer" className="inline-block underline">Open the demo ticket</a> : null}
    </section>
    <TicketScanner event={eventId} demo staffKey={secret} />
  </div>;
}
