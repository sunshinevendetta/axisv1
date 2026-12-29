import type { Metadata } from "next";
import AiCreativeClubDeck from "@/components/aicreativeclub/AiCreativeClubDeck";

const shareImage = "https://api.grove.storage/7c93d832cdcc477a30a95cadd4cd51da75c16159ac84c5d456dd31d50400bc0d";

const title = "AI Creative Hackathon";
const description = "January 30, 2027 at Relink Data, Priv. Antonio Maceo 38, Tacubaya, Miguel Hidalgo, 11870 Ciudad de México, CDMX. Five-hour hackathon, 17:00–22:00: create a 60-second cinematic video using Claude and Higgsfield. Claude + Higgsfield power the creative workflow. Marcela Recio and content creators judge one first-place winner. Anana, official ChatGPT Mexico creator, remains a creative reference. We seek US$1,000 in cash prize funding for one first-place winner and participant tool access. After party 22:00–02:00. 120 expected guests, 100 seats and 120 additional after-party guests.";

export const metadata: Metadata = {
  title: `${title} — January 30, 2027`,
  description,
  alternates: { canonical: "/aicreativehackathon" },
  robots: { index: false, follow: false },
  openGraph: {
    title: `${title} — January 30, 2027`,
    description,
    url: "https://axis.show/aicreativehackathon",
    type: "website",
    siteName: "AXIS",
    images: [{
      url: shareImage,
      type: "image/png",
      width: 1254,
      height: 1254,
      alt: "AI Creative Hackathon — January 30, 2027 at Relink Data",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} — January 30, 2027`,
    description,
    images: [shareImage],
  },
};

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: title,
  image: shareImage,
  description,
  startDate: "2027-01-30T17:00:00-06:00",
  endDate: "2027-01-31T02:00:00-06:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "Relink Data",
    hasMap: "https://maps.app.goo.gl/f6KBqj9RCi7vFuw89?g_st=ac",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Priv. Antonio Maceo 38, Tacubaya, Miguel Hidalgo",
      addressLocality: "Ciudad de México",
      postalCode: "11870",
      addressRegion: "CDMX",
      addressCountry: "MX",
    },
  },
  organizer: { "@type": "Organization", name: "AXIS", url: "https://axis.show" },
  subEvent: {
    "@type": "Event",
    name: "60-second cinematic video hackathon",
    startDate: "2027-01-30T17:00:00-06:00",
    endDate: "2027-01-30T22:00:00-06:00",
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
        <p>Create a cinematic video exactly 60 seconds long, using Claude and Higgsfield, within five hours. Talks, creative work and final screenings run from 5 PM to 10 PM.</p>
        <h2>The jury and prize</h2>
        <p>Marcela Recio and content creators select one winner. We seek US$1,000 for the single first-place cash prize. Anana remains a creative reference.</p>
        <h2>The experience</h2>
        <p>The existing gallery, creative activities, community, hospitality and music format continues. After party from 10 PM to 2 AM.</p>
      </article>
      <AiCreativeClubDeck eventPath="/aicreativehackathon" eventTitle={title} theme="light" />
    </>
  );
}
