import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { ticketOrigin } from "@/src/lib/tickets";
import { ticketEvents, isTicketEvent } from "@/src/lib/ticket-events";
import { withTicketStore } from "@/src/lib/ticket-store";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tu boleto AXIS", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function TicketPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();
  const ticket = await withTicketStore((state) => state.tickets.find((item) => item.token === token));
  if (!ticket || !isTicketEvent(ticket.event) || !["paid", "revoked"].includes(ticket.status)) notFound();
  const event = ticketEvents[ticket.event];
  const valid = ticket.status === "paid" && !ticket.usedAt;
  const qr = valid ? await QRCode.toDataURL(`${ticketOrigin()}/tickets/${token}`, { width: 600, margin: 4, errorCorrectionLevel: "M" }) : null;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.address}`)}`;
  return <main className="min-h-screen bg-black px-6 py-10 text-white"><div className="mx-auto max-w-lg space-y-6 text-center">
    <p className="text-xs uppercase tracking-[0.3em] text-white/60">AXIS / Tu boleto</p>
    <h1 className="text-3xl">{event.name}</h1>
    <p>{event.fullDate}<br />{event.time} · {event.timezone}</p>
    <p>{event.venue}<br /><span className="text-white/65">{event.address}</span></p>
    <p>{ticket.name}{ticket.orderQuantity ? <><br /><span className="text-sm text-white/65">Boleto {ticket.ordinal} de {ticket.orderQuantity}</span></> : null}</p>
    {qr ? <>
      <Image unoptimized src={qr} alt="Tu QR único de acceso" width={600} height={600} className="mx-auto h-auto w-full max-w-[360px] bg-white" priority />
      <a href={qr} download={`axis-ticket-${ticket.ordinal || 1}.png`} className="inline-block rounded-full bg-white px-6 py-3 text-black">Descargar mi QR</a>
      <p className="text-sm leading-6 text-white/70">Un boleto · Un acceso. Guarda tu QR y preséntalo en la entrada con el brillo de pantalla alto. No lo compartas públicamente.</p>
    </> : <p role="status" className="rounded-xl border border-white/20 p-5">{ticket.status === "revoked" ? "Este boleto fue cancelado o reembolsado y ya no permite el acceso." : "Este boleto ya fue utilizado."}</p>}
    <p className="break-all text-xs text-white/45">Boleto: {ticket.id}</p>
    <a href={maps} rel="noreferrer" className="inline-block underline">Ver ubicación</a>
    <p><a href="mailto:hello@axis.show" className="text-sm underline">Ayuda con mi boleto</a></p>
  </div></main>;
}
