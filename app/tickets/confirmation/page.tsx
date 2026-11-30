import TicketOrderStatus from "@/components/tickets/TicketOrderStatus";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tus boletos AXIS", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function TicketConfirmation({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  return <TicketOrderStatus sessionId={session_id} />;
}
