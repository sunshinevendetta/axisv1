import Link from "next/link";
import { ticketEvents } from "@/src/lib/ticket-events";

export const metadata = { title: "Admin ticket scanners", robots: { index: false, follow: false } };

export default function TicketCheckIn() {
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="mx-auto max-w-lg space-y-6">
        <p className="text-sm uppercase tracking-widest text-zinc-400">AXIS / Admin</p>
        <h1 className="text-3xl">Ticket scanners</h1>
        <p>Open the scanner for your event. Your staff key is required to admit guests.</p>
        <Link href="/tickets/admin" className="inline-block underline">Ticket configuration and email delivery</Link>
        {Object.entries(ticketEvents).map(([id, event]) => (
          <Link key={id} href={`/tickets/check-in/${id}`} className="block rounded-xl border border-zinc-700 p-6 hover:border-white focus-visible:outline focus-visible:outline-2">
            <h2 className="text-xl">{event.name}</h2>
            <p className="mt-2 text-zinc-400">{event.date}</p>
            <p className="mt-4">Open QR scanner &rarr;</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
