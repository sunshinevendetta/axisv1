export default function TicketConfirmation() {
  return <main className="min-h-screen bg-black text-white p-10"><h1 className="text-3xl">Gracias por tu compra</h1><p className="mt-6">Cuando Stripe confirme tu pago, recibirás tu boleto con un QR único por email. Los pagos pendientes todavía no generan acceso.</p><p className="mt-4">Revisa también tu carpeta de spam. No compartas tu QR: es válido para un solo acceso.</p></main>;
}
