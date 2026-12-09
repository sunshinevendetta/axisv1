import type { Metadata } from "next";
import NeoRenaissanceDeck from "@/components/neorenaissance-casaluma/NeoRenaissanceDeck";
import NeoRenaissancePlanContent from "@/components/neorenaissance-casaluma/NeoRenaissancePlanContent";

/* Next's dev-mode static route cache goes stale whenever any other route
   recompiles (shared chunk hashes shift under it), serving this page's HTML
   with asset references that 404 and never hydrate. Opting out of caching
   avoids that class of bug; this route has no traffic volume to benefit
   from it anyway. */
export const dynamic = "force-dynamic";

const title = "Neo Renaissance · Claude Community Workshop · Casa Luma";
const description =
  "A Claude community event at Casa Luma, Mexico City, during Mexico Tech Week on Thursday, October 29, 2026: the event window runs 16:00 to 02:00, with a seated, hands-on Claude workshop for the music industry from 17:00 to 21:00 for 100 attendees, followed from 21:00 to 02:00 by the Neo Renaissance party for 120 more guests. The Gallery forms part of the experience. Host venue: Casa Luma, Tinala 145, Roma Norte, CDMX. Produced by AXIS.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Neo Renaissance",
    "Claude community event",
    "Claude workshop for the music industry",
    "Mexico Tech Week 2026",
    "Casa Luma",
    "AXIS",
    "October 29 2026",
    "Mexico City event",
    "live coding",
  ],
  alternates: { canonical: "/neorenaissance-casaluma" },
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title,
    description,
    url: "https://axis.show/neorenaissance-casaluma",
    siteName: "AXIS",
    type: "website",
    images: [
      {
        url: "https://api.grove.storage/04608082b58839246b4f6e85c88dd655f17989f54facf171ba0f3cfd3045f091",
        width: 1396,
        height: 1125,
        alt: "Official Neo Renaissance campaign poster",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://api.grove.storage/04608082b58839246b4f6e85c88dd655f17989f54facf171ba0f3cfd3045f091"],
  },
};

export default function NeoRenaissanceCasaLumaPage() {
  return (
    <>
      <NeoRenaissancePlanContent />
      <NeoRenaissanceDeck />
    </>
  );
}
