import type { Metadata } from "next";
import ArenaDeck2026 from "@/components/tradingarena2026/ArenaDeck2026";

const DESCRIPTION =
  "Trading Arena 2026: el torneo de trading mas intenso jamas realizado en LATAM, " +
  "con Human Traders, AI Agents, mercados en movimiento y leaderboards en vivo.";

export const metadata: Metadata = {
  title: "Trading Arena 2026 · Venue Proposal",
  description: DESCRIPTION,
  keywords: [
    "AXIS",
    "venue proposal",
    "trading arena",
    "AI trading",
    "traders humanos",
    "Ciudad de Mexico",
    "propuesta de sede",
  ],
  alternates: { canonical: "/tradingarena2026" },
  openGraph: {
    title: "Trading Arena 2026 · Venue Proposal",
    description: DESCRIPTION,
    url: "https://axis.show/tradingarena2026",
    type: "website",
    images: ["https://api.grove.storage/7718d42573acf68d5afc4e2d4de5f277b619f183da7d490028d78f0d0d52b5d3"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trading Arena 2026 · Venue Proposal",
    description: DESCRIPTION,
    images: ["https://api.grove.storage/7718d42573acf68d5afc4e2d4de5f277b619f183da7d490028d78f0d0d52b5d3"],
  },
};

export default function TradingArena2026Page() {
  return <ArenaDeck2026 />;
}
