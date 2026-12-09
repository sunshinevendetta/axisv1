"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMail } from "react-icons/fi";
import ModelViewer from "@/components/arapp/ModelViewer";
import { ticketPaymentLinks } from "@/src/lib/ticket-events";

const ACCENT = "#81f4f2";

const TICKER = [
  "Viernes 18 de diciembre de 2026",
  "9:00 PM",
  "The Second Nature / Fiquet / Zord-On",
  "Casa Luma / Tonalá 145 / Roma Norte"
];

export default function FestivalSimbiosisRsvp() {
  return (
    <main className="relative isolate min-h-screen w-full overflow-hidden bg-black text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <Image
          src="https://api.grove.storage/8880919c3a9048b8caa3b9db1f308af787af8505b51c53b6042652ab131fd58a"
          alt=""
          fill
          priority
          className="scale-110 object-cover blur-[2px] saturate-[1.15]"
        />
        <div className="absolute inset-0 bg-black/48" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(34,122,136,0.35),transparent_60%)] mix-blend-screen" />
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${ACCENT}33, transparent 55%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black" />
        <div
          className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"https://api.grove.storage/88a96954953f036cbc244b910b1fe22c6def390199b5cad8ada4199aafec1af4\")",
          }}
        />
        <div className="absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_3px)]" />
      </div>

      <div
        className="relative z-10 overflow-hidden border-y py-2"
        style={{ borderColor: `${ACCENT}40`, background: "rgba(0,0,0,0.45)" }}
      >
        <div className="cm-marquee flex w-max gap-8 whitespace-nowrap font-bingo text-sm uppercase tracking-[0.25em] sm:text-base">
          {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8" style={{ color: i % 2 ? ACCENT : "#fff" }}>
              {t}
              <span style={{ color: ACCENT }}>*</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-44px)] w-full max-w-2xl flex-col items-center px-5 pb-14 pt-8 text-center sm:px-8">
        <header className="flex w-full items-center justify-between">
          <Link
            href="/"
            aria-label="Go to AXIS home"
            className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.34em] text-white/60 transition hover:text-white"
          >
            <Image src="https://api.grove.storage/d2c60cf9d0f1634da69319274f33bb9abfb546b8dc82e4a8866e54c05d69792f" alt="" width={84} height={26} className="h-6 w-auto opacity-90" priority />
          </Link>
          <span
            className="rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.3em] backdrop-blur"
            style={{ borderColor: `${ACCENT}55`, color: ACCENT }}
          >
            Tickets
          </span>
        </header>

        <p className="cm-rise mt-9 font-bingo text-[11px] uppercase tracking-[0.45em] text-white/55" style={{ animationDelay: "60ms" }}>
          Casa Luma presenta
        </p>

        <h1
          className="cm-rise mt-3 font-bingo text-[2.8rem] uppercase leading-[0.78] tracking-[0] sm:text-[4.5rem]"
          style={{
            color: ACCENT,
            textShadow: `0 0 28px ${ACCENT}99, 0 0 64px ${ACCENT}55, 2px 2px 0 rgba(37,146,225,0.4)`,
            animationDelay: "120ms",
          }}
        >
          Festival
          <br />
          Simbiosis
        </h1>
        <p
          className="cm-rise mt-4 font-bingo text-base uppercase tracking-[0.4em] text-white sm:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          Primera edición / Rock · Post folk · Jazz fusión
        </p>

        <div className="cm-rise relative mt-9 w-full" style={{ animationDelay: "260ms" }}>
          <div
            className="relative mx-auto aspect-square w-full max-w-[400px] rounded-[28px] p-[2px]"
            style={{ background: `linear-gradient(140deg, ${ACCENT}, transparent 45%, rgba(37,146,225,0.4))` }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-black/30 backdrop-blur-sm">
              <ModelViewer
                src="https://api.grove.storage/f8743aa318b88b1c3b656e563b6c1ab419a7d2d20491442634e64c46d7ad3835"
                poster="https://api.grove.storage/8880919c3a9048b8caa3b9db1f308af787af8505b51c53b6042652ab131fd58a"
                alt="FestivalSimbiosis 3D poster"
                className="!rounded-[26px] !bg-transparent"
              />
              <span
                className="pointer-events-none absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-white/75 backdrop-blur"
                style={{ borderColor: `${ACCENT}55`, background: "rgba(0,0,0,0.4)" }}
              >
                Drag to spin
              </span>
            </div>
          </div>
        </div>

        <div className="cm-rise mt-9 flex flex-col items-center gap-2" style={{ animationDelay: "320ms" }}>
          <p className="font-bingo text-2xl uppercase tracking-[0.12em] text-white sm:text-3xl">
            Viernes 18 de diciembre de 2026
          </p>
          <p className="font-bingo text-xl uppercase tracking-[0.3em]" style={{ color: ACCENT }}>
            9:00 PM
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase tracking-[0.22em]">
            <span className="border border-white/15 bg-white/[0.04] px-3 py-1.5 text-white/75 backdrop-blur">
              Ticket / MX$175 incl. AXIS fee
            </span>
            <span
              className="border px-3 py-1.5 backdrop-blur"
              style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}14`, color: "#fff" }}
            >
              The Second Nature / Fiquet / Zord-On
            </span>
          </div>
          <p className="mt-1 text-xs uppercase tracking-[0.26em] text-white/65">
            Casa Luma / Tonalá 145 / Roma Norte / CDMX
          </p>
        </div>

        <div className="cm-rise mt-9 max-w-md space-y-4 text-sm leading-6 text-white/75" style={{ animationDelay: "380ms" }}>
          <p>Festival Simbiosis</p>
          <p>En esta primera edición se presentarán tres bandas que comparten el gusto por experimentar y fusionar diferentes géneros como lo son el rock progresivo y experimental, el post folk, y jazz fusión. Los encargados de esta primera edición serán dos bandas originarias de la Ciudad de México, Zord-On y Fiquet. También contaremos con The Second Nature que nos visita desde Italia para presentar su proyecto por primera vez en Ciudad de México.</p>
        </div>

        <div
          className="cm-rise mt-10 w-full max-w-md rounded-[20px] p-[1.5px] text-left"
          style={{
            background: `linear-gradient(160deg, ${ACCENT}66, rgba(255,255,255,0.08) 45%, rgba(37,146,225,0.4))`,
            animationDelay: "440ms",
          }}
        >
          <div className="rounded-[19px] border border-white/5 bg-black/65 p-6 backdrop-blur-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bingo text-[11px] uppercase tracking-[0.34em]" style={{ color: ACCENT }}>
                  Tickets
                </p>
                <h2 className="mt-1 font-bingo text-2xl uppercase leading-tight text-white">
                  Get your tickets
                </h2>
              </div>
              <span
                className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border text-white"
                style={{ borderColor: `${ACCENT}66`, background: `${ACCENT}1f` }}
              >
                <FiMail aria-hidden />
              </span>
            </div>

            <p className="mt-6 text-xs leading-5 text-white/60">
              MX$175 per ticket, including the MX$25 AXIS fee. Choose your ticket quantity and pay securely on Stripe. Each ticket has its own entry QR, available after payment confirmation and sent by email.
            </p>
            <a
              href={ticketPaymentLinks.festivalsimbiosis}
              className="group mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full px-5 font-bingo text-base uppercase tracking-[0.2em] text-black transition hover:brightness-110"
              style={{ background: ACCENT, boxShadow: `0 0 30px ${ACCENT}66` }}
            >
              Buy tickets
              <FiArrowRight aria-hidden className="transition group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-white/60">Casa Luma · Roma Norte · CDMX</p>
      </div>

      <style>{`
        @keyframes cm-marquee-kf {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .cm-marquee { animation: cm-marquee-kf 28s linear infinite; }
        @keyframes cm-rise-kf {
          from { opacity: 0; transform: translateY(18px); filter: blur(6px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .cm-rise { opacity: 0; animation: cm-rise-kf 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .cm-marquee, .cm-rise { animation: none; }
          .cm-rise { opacity: 1; transform: none; filter: none; }
        }
      `}</style>
    </main>
  );
}
