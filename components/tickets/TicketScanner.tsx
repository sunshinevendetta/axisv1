"use client";

import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { ticketEvents, type TicketEvent } from "@/src/lib/ticket-events";

export default function TicketScanner({ event, demo = false, staffKey }: { event: TicketEvent; demo?: boolean; staffKey?: string }) {
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!scanning) return;
    let stopped = false;
    let stream: MediaStream | undefined;
    let frame = 0;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 640 } }, audio: false });
        if (stopped) { stream.getTracks().forEach((track) => track.stop()); return; }
        if (!video.current) return;
        video.current.srcObject = stream;
        await video.current.play();
        const scan = () => {
          if (stopped) return;
          const element = video.current;
          if (element && element.readyState >= 2 && context) {
            canvas.width = element.videoWidth;
            canvas.height = element.videoHeight;
            context.drawImage(element, 0, 0);
            const data = context.getImageData(0, 0, canvas.width, canvas.height);
            const qr = jsQR(data.data, data.width, data.height);
            if (qr) { setCode(qr.data); setScanning(false); setMessage("QR captured. Confirm admission below."); return; }
          }
          frame = requestAnimationFrame(scan);
        };
        scan();
      } catch { setMessage("Camera unavailable. Paste the ticket URL or code below."); setScanning(false); }
    }
    void start();
    return () => { stopped = true; cancelAnimationFrame(frame); stream?.getTracks().forEach((track) => track.stop()); };
  }, [scanning]);

  async function redeem() {
    setBusy(true);
    setMessage("");
    try {
      let token = code.trim();
      if (token.startsWith("https://") || token.startsWith("http://")) {
        const url = new URL(token);
        const pattern = demo ? /^\/posadademo\/ticket\/[a-f0-9]{64}$/ : /^\/tickets\/[a-f0-9]{64}$/;
        const trustedOrigin = url.origin === window.location.origin || (url.protocol === "https:" && !url.port && ["axis.show", "www.axis.show"].includes(url.hostname));
        if (!trustedOrigin || !pattern.test(url.pathname)) throw new Error("This QR is not valid for this scanner.");
        token = url.pathname.split("/").pop() || "";
      }
      const response = await fetch(demo ? "/api/posadademo/redeem" : "/api/tickets/redeem", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${staffKey ?? secret}` }, body: JSON.stringify({ event, token }) });
      const data = await response.json().catch(() => ({ error: "Ticket service unavailable. Please retry validation." }));
      if (!response.ok) throw new Error(data.error || "Admission failed");
      setMessage(`${demo ? "DEMO SCAN OK" : "ADMITTED"} · ${data.name}`);
      setCode("");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not validate ticket. Try again."); }
    finally { setBusy(false); }
  }

  return <main className="min-h-screen bg-black text-white p-6"><div className="mx-auto max-w-lg space-y-6">
    <p className="text-sm uppercase tracking-widest text-zinc-400">AXIS / Admin check-in</p>
    <h2 className="text-3xl">{demo ? "DEMO scanner / " : ""}{ticketEvents[event].name}</h2>
    <p className="text-zinc-400">{ticketEvents[event].date}</p>
    {staffKey === undefined ? <label className="block">Staff key<input type="password" autoComplete="off" value={secret} onChange={(e) => setSecret(e.target.value)} className="block w-full rounded border p-3 bg-zinc-900" /></label> : null}

    <button disabled={!(staffKey ?? secret) || busy} className="rounded border p-3 disabled:opacity-40" onClick={() => setScanning(!scanning)}>{scanning ? "Stop camera" : "Scan ticket QR"}</button>
    {scanning ? <video ref={video} muted playsInline className="w-full" aria-label="Ticket QR scanner" /> : null}
    <label className="block">Ticket URL or code<textarea value={code} onChange={(e) => setCode(e.target.value)} className="block w-full rounded border p-3 bg-zinc-900" /></label>
    <button disabled={busy || !(staffKey ?? secret) || !code} onClick={() => void redeem()} className="rounded bg-white text-black p-4 disabled:opacity-40">{busy ? "Checking…" : demo ? "Run demo scan · use demo QR" : "Confirm admission · use ticket"}</button>
    <p role="status" aria-live="polite">{message}</p>
    <p className="text-sm text-zinc-400">{demo ? "Demo QRs only. A successful demo scan does not grant real event admission. Send another demo email to repeat the presentation." : `Only tickets for ${ticketEvents[event].name} are accepted here. Only confirm when the guest is entering. A second scan cannot admit the same ticket again.`}</p>
  </div></main>;
}
