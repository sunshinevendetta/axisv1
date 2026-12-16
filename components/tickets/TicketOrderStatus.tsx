"use client";

import { useEffect, useState } from "react";

type Order = {
  status: "pending" | "paid" | "revoked";
  event?: string;
  tickets?: { id: string; url: string; used: boolean; emailSent: boolean }[];
  error?: string;
};

export default function TicketOrderStatus({ sessionId }: { sessionId?: string }) {
  const [order, setOrder] = useState<Order>({ status: "pending" });
  const [waiting, setWaiting] = useState(!!sessionId);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    async function poll() {
      attempts++;
      try {
        const response = await fetch(`/api/tickets/order?session_id=${encodeURIComponent(sessionId!)}`, { cache: "no-store", signal: controller.signal });
        const result = await response.json() as Order;
        if (controller.signal.aborted) return;
        if (response.ok) {
          setOrder(result);
          setError("");
          if (result.status === "revoked" || (result.status === "paid" && result.tickets?.every((ticket) => ticket.emailSent))) { setWaiting(false); return; }
        } else {
          setError(result.error || "No pudimos consultar tu compra. Intenta de nuevo.");
          if (response.status === 400) { setWaiting(false); return; }
        }
      } catch {
        if (controller.signal.aborted) return;
        setError("No pudimos conectar. Tus boletos también llegarán por correo.");
      }
      if (attempts < 40) timer = setTimeout(() => void poll(), 3000);
      else setWaiting(false);
    }
    void poll();
    return () => { controller.abort(); if (timer) clearTimeout(timer); };
  }, [sessionId]);

  return <main className="min-h-screen bg-black px-6 py-14 text-white"><div className="mx-auto max-w-xl space-y-6">
    <p className="text-xs uppercase tracking-[0.3em] text-white/60">AXIS / Tickets</p>
    <h1 className="text-3xl">{order.status === "paid" ? "Tus boletos están listos" : order.status === "revoked" ? "Compra cancelada o reembolsada" : "Gracias por tu compra"}</h1>
    {order.event ? <p className="text-xl">{order.event}</p> : null}
    <div role="status" aria-live="polite">
      {order.status === "paid" ? <p className="leading-7 text-white/75">Pago confirmado. No necesitas volver a pagar. Puedes abrir tus QR aquí aunque el correo siga en proceso.</p> : null}
      {order.status === "pending" ? <p className="leading-7 text-white/75">{waiting ? "Esperando la confirmación segura de Stripe…" : "Cuando Stripe confirme el pago, recibirás un correo con cada boleto. Los pagos pendientes todavía no generan acceso. Revisa también tu carpeta de spam."}</p> : null}
      {order.status === "revoked" ? <p className="text-white/75">Los QR de esta compra ya no permiten el acceso. Escríbenos si necesitas ayuda.</p> : null}
    </div>
    {error && order.status === "pending" ? <p role="alert" className="text-amber-200">{error}</p> : null}
    {order.tickets?.map((ticket, index) => <div key={ticket.id} className="rounded-xl border border-white/20 p-5">
      <p className="font-semibold">Boleto {index + 1}{ticket.used ? " · Ya utilizado" : ""}</p>
      <p className="mt-2 text-sm text-white/60">{ticket.emailSent ? "Correo enviado. También puedes abrir tu QR aquí." : "Tu QR está listo. El envío por correo está en proceso."}</p>
      <a className="mt-4 inline-block rounded-full bg-white px-5 py-3 text-black" href={ticket.url}>Abrir mi QR</a>
    </div>)}
    {!waiting && order.status === "pending" && sessionId ? <button className="rounded-full border px-5 py-3" onClick={() => window.location.reload()}>Actualizar compra</button> : null}
    <p className="text-sm leading-6 text-white/60">Cada QR permite un solo acceso. Guarda tus boletos y no los compartas públicamente.</p>
    <a className="inline-block underline" href="mailto:hello@axis.show">Ayuda con mis boletos</a>
  </div></main>;
}
