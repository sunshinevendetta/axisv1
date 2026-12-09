import type { Metadata } from "next";
import ClubMexaRsvp from "@/components/clubmexa/ClubMexaRsvp";

export const metadata: Metadata = {
  title: "Clubmexa Check In",
  description: "Welcome to Club Mexa.",
  alternates: { canonical: "/clubmexa" },
  openGraph: {
    title: "Clubmexa Check In",
    description: "Welcome to Club Mexa.",
    url: "https://axis.show/clubmexa",
    images: [
      {
        url: "https://api.grove.storage/7d761b6aa971a268ce8de9c9c3eddc26e5948a1d6845d39894c726b866967e3f",
        width: 1200,
        height: 630,
        alt: "AXIS",
      },
    ],
  },
};

export default function ClubMexaPage() {
  return <ClubMexaRsvp />;
}
