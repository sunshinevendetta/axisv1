import groveMedia from "@/src/content/grove-media.json";
import { ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";
import type { StoredTicket } from "@/src/lib/ticket-store";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

function money(amount: number) {
  return `MX$${(amount / 100).toFixed(2)}`;
}

// Email clients load branding themselves. Ticket delivery must never download
// a decorative asset from a third-party host before sending the QR.
function brandLogoSrc() { return groveMedia["/logow.png"].url; }

export function ticketEmail(ticket: StoredTicket, eventId: TicketEvent, url: string, qr: Buffer, demo = false) {
  const event = ticketEvents[eventId];
  const name = escapeHtml(ticket.name);
  const position = ticket.orderQuantity ? `Boleto ${ticket.ordinal} de ${ticket.orderQuantity}` : "Tu boleto";
  const safeUrl = escapeHtml(url);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.address}`)}`;
  const details = [
    ["Titular", name],
    ["Email", escapeHtml(ticket.email)],
    ["Fecha", event.fullDate],
    ["Hora", `${event.time} · ${event.timezone}`],
    ["Lugar", `${event.venue}<br/>${event.address}`],
    ["Lineup", event.lineup],
    ["Experiencia", event.experience],
    ["Boleto", escapeHtml(ticket.id)],
  ].map(([label, value]) => `<tr><td width="92" valign="top" style="padding:12px 0;border-bottom:1px solid #e5e5e5;color:#666;font-size:12px;">${label}</td><td valign="top" style="padding:12px 0 12px 12px;border-bottom:1px solid #e5e5e5;color:#151515;font-size:14px;line-height:1.6;overflow-wrap:anywhere;word-break:break-word;">${value}</td></tr>`).join("");
  const email = {
    subject: `${position} y QR de acceso | ${event.name}`,
    text: `${event.name}\nPAGO CONFIRMADO · 1 BOLETO / 1 ACCESO\n\n${position}. Hola ${ticket.name}, tu boleto está listo.\n\nTitular: ${ticket.name}\nEmail: ${ticket.email}\nBoleto: ${ticket.id}\nFecha: ${event.fullDate}\nHora: ${event.time} (${event.timezone})\nLugar: ${event.venue}\nDirección: ${event.address}\nLineup: ${event.lineup}\nExperiencia: ${event.experience}\n\nEntrada: ${money(event.admission)}\nComisión AXIS: ${money(event.fee)}\nTotal de este boleto: ${money(event.admission + event.fee)} MXN\n\nTu QR único está adjunto como axis-ticket.png. También puedes abrir tu boleto: ${url}\nMapa: ${maps}\n\nPresenta tu QR en la entrada con el brillo de pantalla alto. Es válido para un solo acceso y deja de funcionar después del primer ingreso. No compartas este boleto.\n\n¿Necesitas ayuda? Responde a este correo.\nBuilt on AXIS · https://axis.show`,
    html: `<!doctype html>
<html lang="es"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>Tu boleto | ${event.name}</title></head>
<body style="margin:0;padding:0;background:#111;font-family:Arial,Helvetica,sans-serif;color:#171717;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Tu acceso a ${event.name} está confirmado. Encuentra aquí tu QR único, horario y ubicación.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#111;table-layout:fixed;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;table-layout:fixed;background:#faf9f6;">
<tr><td style="background:#080808;padding:28px 24px;border-top:4px solid ${event.accent};"><img src="${brandLogoSrc()}" width="88" alt="AXIS" style="display:block;width:88px;height:auto;"/><p style="margin:24px 0 8px;font-size:11px;letter-spacing:3px;color:${event.accent};">PAGO CONFIRMADO / TU BOLETO</p><h1 style="margin:0;color:#fff;font-size:30px;line-height:1.2;">${event.name}</h1><p style="margin:14px 0 0;color:#ddd;font-size:14px;line-height:1.7;">${event.fullDate}<br/>${event.time} · ${event.venue} · CDMX</p></td></tr>
<tr><td align="center" style="padding:28px 20px 12px;"><p style="margin:0 0 8px;font-size:20px;font-weight:bold;">Hola, ${name}.</p><p style="margin:0 0 12px;font-size:14px;color:#555;">${position}</p><p style="margin:0 0 20px;font-size:14px;color:#555;line-height:1.7;">Este es tu QR personal de acceso.<br/>Guárdalo y preséntalo en la entrada.</p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="background:#fff;border:1px solid #e3e3e3;"><tr><td style="padding:8px;background:#fff;"><img src="cid:ticket-qr" width="264" height="264" alt="Tu QR único de acceso. Si no se muestra, abre axis-ticket.png o el enlace de tu boleto." style="display:block;width:264px;max-width:100%;height:auto;background:#fff;"/></td></tr></table>
<p style="margin:16px 0 20px;font-size:11px;letter-spacing:2px;font-weight:bold;">1 BOLETO / 1 ACCESO</p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="#151515" style="border-radius:4px;text-align:center;"><a href="${safeUrl}" style="display:inline-block;padding:16px 28px;color:#fff;text-decoration:none;font-size:14px;font-weight:bold;">Abrir mi boleto</a></td></tr></table>
<p style="margin:16px 0 0;font-size:12px;color:#666;line-height:1.6;">Tu QR también viene adjunto como <strong>axis-ticket.png</strong>.</p></td></tr>
<tr><td style="padding:20px 24px;"><h2 style="margin:0 0 8px;font-size:18px;">Todo para tu llegada</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;">${details}</table><p style="margin:18px 0 0;"><a href="${escapeHtml(maps)}" style="font-size:14px;color:#151515;">Ver ubicación en el mapa &rarr;</a></p></td></tr>
<tr><td style="padding:0 24px 24px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#efeee9;"><tr><td style="padding:18px;font-size:14px;line-height:1.9;">Entrada: ${money(event.admission)}<br/>Comisión AXIS: ${money(event.fee)}<br/><strong>Total de este boleto: ${money(event.admission + event.fee)} MXN</strong></td></tr></table><p style="margin:20px 0 0;font-size:13px;color:#555;line-height:1.8;"><strong>Importante:</strong> cada QR es único y permite un solo ingreso. Después del primer escaneo de entrada queda utilizado. No lo compartas ni lo publiques. Lleva tu QR listo y sube el brillo de tu pantalla al llegar.</p></td></tr>
<tr><td align="center" style="padding:26px 24px;background:#080808;color:#aaa;font-size:12px;line-height:1.8;">¿Necesitas ayuda? Responde a este correo.<br/><a href="https://axis.show" style="color:#fff;text-decoration:none;letter-spacing:2px;">BUILT ON AXIS</a></td></tr>
</table></td></tr></table></body></html>`,
    attachments: [
      { filename: "axis-ticket-qr.png", content: qr, contentType: "image/png", cid: "ticket-qr", contentDisposition: "inline" as const },
      { filename: "axis-ticket.png", content: qr, contentType: "image/png", contentDisposition: "attachment" as const },
    ],
  };
  if (demo) {
    email.subject = `[DEMO] ${email.subject}`;
    email.text = `DEMOSTRACIÓN · NO ES UN BOLETO REAL · NO SE REALIZÓ NINGÚN COBRO\n\n${email.text}`
      .replaceAll("PAGO CONFIRMADO", "DEMO SIN PAGO").replaceAll("Total de este boleto:", "Precio de referencia (no cobrado):");
    email.html = email.html.replace("<h1 style=", '<p style="margin:0 0 16px;color:#fff;font-weight:bold;">DEMO / SIN PAGO / NO VÁLIDO PARA INGRESO REAL</p><h1 style=')
      .replaceAll("PAGO CONFIRMADO", "DEMO SIN PAGO").replaceAll("Total de este boleto:", "Precio de referencia (no cobrado):");
  }
  return email;
}
