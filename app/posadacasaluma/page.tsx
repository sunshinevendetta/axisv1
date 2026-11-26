import type { Metadata } from "next";
import PosadaCasaLumaRsvp from "@/components/posadacasaluma/PosadaCasaLumaRsvp";

export const metadata: Metadata = {
  title: "Posada Casa Luma | Casa Luma",
  description: "Celebra la Posada Casa Luma el 12 de diciembre de 2026: música, baile, piñata y comunidad en Roma Norte.",
  alternates: { canonical: "/posadacasaluma" },
  openGraph: {
    title: "Posada Casa Luma | Casa Luma",
    description: "Una noche para compartir, brindar y bailar con DJ Rash y DJ Yabusshi en Casa Luma.",
    url: "https://axis.show/posadacasaluma",
    images: [
      {
        url: "/posadacasaluma/poster.jpg",
        width: 800,
        height: 1200,
        alt: "Posada Casa Luma",
      },
    ],
  },
};

export default function PosadaCasaLumaPage() {
  return <PosadaCasaLumaRsvp />;
}
