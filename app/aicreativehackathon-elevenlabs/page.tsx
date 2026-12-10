import type { Metadata } from "next";
import AiCreativeClubDeck from "@/components/aicreativeclub/AiCreativeClubDeck";

export const dynamic = "force-dynamic";

const title = "AI Creative Hackathon — Claude + ElevenLabs";
const description = "January 21, 2027 at AXIS Speakeasy Club, Álvaro Obregón 180, Roma Norte, Mexico City. Five-hour hackathon, 17:00–22:00: create a 60-second cinematic video using Claude and ElevenLabs. Claude + ElevenLabs power the creative workflow. Marcela Recio creates the cinematic idea challenge. Marcela, Anana and Sunshine judge one first-place winner. Anana is an official ChatGPT Mexico creator. We seek US$1,000 in cash prize funding for one first-place winner and participant tool access. After party 22:00–02:00. 120 expected guests, 100 seats and 120 additional after-party guests.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aicreativehackathon-elevenlabs" },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://axis.show/aicreativehackathon-elevenlabs",
    type: "website",
    siteName: "AXIS",
    images: [{
      url: "https://api.grove.storage/cdca1161d80983383379ae40d0a0a3f64c10cb210c4748315e9883f1fbd05e79",
      width: 1254,
      height: 1254,
      alt: "AI Creative Hackathon — January 21, 2027 at AXIS Speakeasy Club",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://api.grove.storage/cdca1161d80983383379ae40d0a0a3f64c10cb210c4748315e9883f1fbd05e79"],
  },
};

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: title,
  image: "https://api.grove.storage/cdca1161d80983383379ae40d0a0a3f64c10cb210c4748315e9883f1fbd05e79",
  description,
  startDate: "2027-01-21T17:00:00-06:00",
  endDate: "2027-01-22T02:00:00-06:00",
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
    startDate: "2027-01-21T17:00:00-06:00",
    endDate: "2027-01-21T22:00:00-06:00",
  },
};

export default function AiCreativeHackathonElevenLabsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event).replace(/</g, "\\u003c") }} />
      <article className="sr-only">
        <h1>{title}</h1>
        <p>{description}</p>
        <h2>The challenge</h2>
        <p>Respond to Marcela Recio’s cinematic idea challenge with an original 60-second film using Claude and ElevenCreative for the story, visuals, voices, music and sound, within five hours. Talks, creative work and final screenings run from 5 PM to 10 PM.</p>
        <h2>The jury and prize</h2>
        <p>Marcela Recio, Anana and Sunshine select one winner. We seek US$1,000 for the single first-place cash prize and ElevenLabs Creator access and production credits for 100 participants.</p>
        <h2>The experience</h2>
        <p>The existing gallery, creative activities, community, hospitality and music format continues. After party from 10 PM to 2 AM.</p>
      </article>
      <AiCreativeClubDeck eventPath="/aicreativehackathon-elevenlabs" eventTitle={title} theme="light" />
    </>
  );
}
