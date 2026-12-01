import { notFound } from "next/navigation";
import PosadaDemo from "@/components/tickets/PosadaDemo";
import { isTicketEvent, ticketEvents } from "@/src/lib/ticket-events";

export const metadata = { title: "Event ticket demo | AXIS", robots: { index: false, follow: false }, referrer: "no-referrer" };

export function generateStaticParams() { return Object.keys(ticketEvents).map((event) => ({ event })); }

export default async function EventTicketDemo({ params }: { params: Promise<{ event: string }> }) {
  const { event } = await params;
  if (!isTicketEvent(event)) notFound();
  return <PosadaDemo event={event} />;
}
