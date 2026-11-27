import { notFound } from "next/navigation";
import TicketScanner from "@/components/tickets/TicketScanner";
import { isTicketEvent, ticketEvents } from "@/src/lib/ticket-events";

export const metadata = { title: "Admin QR scanner", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return Object.keys(ticketEvents).map((event) => ({ event }));
}

export default async function EventScannerPage({ params }: { params: Promise<{ event: string }> }) {
  const { event } = await params;
  if (!isTicketEvent(event)) notFound();
  return <TicketScanner event={event} />;
}
