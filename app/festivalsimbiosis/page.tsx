import type { Metadata } from "next";
import FestivalSimbiosisRsvp from "@/components/festivalsimbiosis/FestivalSimbiosisRsvp";

export const metadata: Metadata = {
  title: "Festival Simbiosis | Casa Luma",
  description: "Festival Simbiosis: The Second Nature, Fiquet y Zord-On. 18 de diciembre de 2026, 9 PM, Casa Luma. MX$150 + MX$25 AXIS fee = MX$175. Compra boletos en Stripe.",
  alternates: { canonical: "/festivalsimbiosis" },
  openGraph: {
    title: "Festival Simbiosis | Casa Luma",
    description: "Primera edición: rock progresivo y experimental, post folk y jazz fusión en Casa Luma.",
    url: "https://axis.show/festivalsimbiosis",
    images: [
      {
        url: "https://api.grove.storage/8880919c3a9048b8caa3b9db1f308af787af8505b51c53b6042652ab131fd58a",
        width: 1024,
        height: 1280,
        alt: "Festival Simbiosis",
      },
    ],
  },
};

export default function FestivalSimbiosisPage() {
  return <FestivalSimbiosisRsvp />;
}
