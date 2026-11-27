import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { ticketOrigin } from "@/src/lib/tickets";
import { ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";

import { withTicketStore } from "@/src/lib/ticket-store";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tu boleto AXIS", robots: { index: false, follow: false }, referrer: "no-referrer" };
export default async function TicketPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();
  const ticket = await withTicketStore((state) => state.tickets.find((item) => item.token === token));
  if (!ticket || ticket.status !== "paid") notFound();
  const event = ticketEvents[ticket.event as TicketEvent];
  const qr = await QRCode.toDataURL(`${ticketOrigin()}/tickets/${token}`, { width: 400, margin: 4 });
  return <main className="min-h-screen bg-black text-white p-8 text-center"><h1 className="text-3xl">{event.name}</h1><p className="my-4">{event.date} · Casa Luma</p>{ticket.usedAt ? <p>Este boleto ya fue utilizado.</p> : <><Image unoptimized src={qr} alt="Tu QR único de acceso" width={400} height={400} className="mx-auto max-w-full" /><p className="mt-6">Un boleto · Un acceso. No compartas tu QR.</p></>}</main>;
}
