import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { ticketOrigin } from "@/src/lib/tickets";
import { withTicketStore } from "@/src/lib/ticket-store";
import { isTicketEvent, ticketEvents } from "@/src/lib/ticket-events";

export const dynamic = "force-dynamic";
export const metadata = { title: "DEMO QR | No real admission", robots: { index: false, follow: false }, referrer: "no-referrer" };
export default async function DemoTicket({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();
  const ticket = await withTicketStore((state) => state.tickets.find((item) => item.token === token && item.status === "demo"), "demo");
  if (!ticket || !isTicketEvent(ticket.event)) notFound();
  const qr = await QRCode.toDataURL(`${ticketOrigin()}/posadademo/ticket/${token}`, { width: 400, margin: 4 });
  return <main className="min-h-screen bg-black p-8 text-center text-white"><h1 className="text-3xl text-amber-300">DEMO / {ticketEvents[ticket.event].name}</h1><p className="my-5">No payment taken. Not valid for real event admission.</p>{ticket.usedAt ? <p>This demo QR has already been used.</p> : <Image unoptimized src={qr} alt="Demo entry QR" width={400} height={400} className="mx-auto max-w-full" />}</main>;
}
