import type { Metadata } from "next";
import AiCreativeClubDeck from "@/components/aicreativeclub/AiCreativeClubDeck";

export const dynamic = "force-dynamic";

const title = "AI Creative Hackathon";
const description = "January 14, 2027 at AXIS Speakeasy Club, Álvaro Obregón 180, Roma Norte, Mexico City. Five-hour hackathon, 17:00–22:00: create a 60-second cinematic video using different tools. Anana, official ChatGPT Mexico creator, leads creation. Sunshine Vendetta talks open-source models and ComfyUI. After party 22:00–02:00. 120 expected guests, 100 seats and 120 additional after-party guests.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aicreativehackathon" },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://axis.show/aicreativehackathon",
    type: "website",
    siteName: "AXIS",
    images: [{
      url: "https://api.grove.storage/35f4c158d2ea70470ba709b78d10b2f2218f070fd4863bdf146a2780e878ce20",
      width: 1254,
      height: 1254,
      alt: "AI Creative Hackathon — January 14, 2027 at AXIS Speakeasy Club",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://api.grove.storage/35f4c158d2ea70470ba709b78d10b2f2218f070fd4863bdf146a2780e878ce20"],
  },
};

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: title,
  image: "https://api.grove.storage/35f4c158d2ea70470ba709b78d10b2f2218f070fd4863bdf146a2780e878ce20",
  description,
  startDate: "2027-01-14T17:00:00-06:00",
  endDate: "2027-01-15T02:00:00-06:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "AXIS Speakeasy Club",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Álvaro Obregón 180, Roma Norte",
      addressLocality: "Mexico City",
      addressRegion: "CDMX",
      addressCountry: "MX",
    },
  },
  organizer: { "@type": "Organization", name: "AXIS", url: "https://axis.show" },
  subEvent: {
    "@type": "Event",
    name: "60-second cinematic video hackathon",
    startDate: "2027-01-14T17:00:00-06:00",
    endDate: "2027-01-14T22:00:00-06:00",
  },
};

export default function AiCreativeHackathonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event).replace(/</g, "\\u003c") }} />
      <article className="sr-only">
        <h1>{title}</h1>
        <p>{description}</p>
        <h2>The challenge</h2>
        <p>Create a cinematic video exactly 60 seconds long, using different tools, within five hours. Talks, creative work and final screenings run from 5 PM to 10 PM.</p>
        <h2>The experience</h2>
        <p>The existing gallery, creative activities, community, hospitality and music format continues. After party from 10 PM to 2 AM.</p>
      </article>
      <AiCreativeClubDeck eventPath="/aicreativehackathon" eventTitle={title} />
    </>
  );
}
