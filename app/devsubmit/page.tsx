import Link from "next/link";
import Footer from "@/components/Footer";
import PillNav from "@/components/PillNav";
import MagicBento, { BentoCardProps } from "@/components/MagicBento";
import SubmissionForm from "@/components/forms/SubmissionForm";
import { publicNavItems } from "@/src/lib/navigation";

const bentoCards: BentoCardProps[] = [
  {
    color: "#05010c",
    label: "Why © AXIS",
    title: "Unusual places, real reactions",
    description: "© AXIS brings onchain OGs and first-time users into the same live experience.",
    imageSrc: "https://api.grove.storage/9b4ac4920770166bde2066f7e9cc0ea98fff01d7f16ba3cf7e3d9ce253d6c70e",
    imageAlt: "AXIS live activation scene",
  },
  {
    color: "#05010c",
    label: "The Ecosystem",
    title: "Yearly seasons, monthly episodes",
    description: "Art, music, apps, and brands share the same activation calendar.",
    imageSrc: "https://api.grove.storage/13244da9ae9cba867fa86f37805b8e8131b8b3c0a950da0d81e928b8e5811c01",
    imageAlt: "AXIS ecosystem overview",
  },
  {
    color: "#05010c",
    label: "The Method",
    title: "Controlled chaos beats boring demos",
    description: "Test MVPs with real people, not just crypto natives. Behavior exposes friction faster than panels or staged demos.",
    imageSrc: "https://api.grove.storage/56227af91ba2c2cce6299a82cffc33c1a466400aae5124b6fb327ed2150f4e81",
    imageAlt: "AXIS field test activation",
  },
  {
    color: "#05010c",
    label: "Activation Model",
    title: "People use it instead of just watch",
    description: "With a small contribution, devs can sponsor one or many app-led experiences. We build mechanics around your apps, merch, rewards, food, drinks, entry, and live participation, with part of that going back to attendees as in-app credits, bonuses, or airdrops.",
    imageSrc: "https://api.grove.storage/297290613d8aef79cc98d027a471f7c9be02e8824bd5173f4b7ff616112dcc3d",
    imageAlt: "AXIS activation model",
  },
  {
    color: "#05010c",
    label: "What To Send",
    title: "Send the clearest live link",
    description: "App, demo, landing page, waitlist, or offer plus the action you want users to take.",
    imageSrc: "https://api.grove.storage/0380e421800feb086f1eb3a2fa298f7b8b6fca5cc457b46d1b049b6764695ef4",
    imageAlt: "AXIS submission guidance visual",
  },
  {
    color: "#05010c",
    label: "Outcome",
    title: "Feedback you can actually use",
    description: "Get pain points, ideas, photos, videos, and testimonials. Part of the contribution can fund gas or user credits.",
    imageSrc: "https://api.grove.storage/89a4a0c9ba7d562d654a1c149f6336c65ca5e3df724cd68ce6c3496eb4b1a18b",
    imageAlt: "AXIS feedback and launch preview",
  },
  {
    color: "#05010c",
    label: "Example Mechanic",
    title: "Token check-in rewards",
    description: "An app rewards attendees with tokens when they check in at the event.",
    imageSrc: "https://api.grove.storage/f391f8fba95cca30baab2210afa969afa890636b5291fbcef3b26185e80cc577",
    imageAlt: "AXIS token check-in mechanic",
  },
  {
    color: "#05010c",
    label: "Example Mechanic",
    title: "Games unlock real rewards",
    description: "A game activation lets players win drinks, merch, or access perks during the event.",
    imageSrc: "https://api.grove.storage/eaef62d7725543d1d6be2febdf180db755303e4dc3c5e25db566dd43cd5c4118",
    imageAlt: "AXIS game reward mechanic",
  },
  {
    color: "#05010c",
    label: "Example Mechanic",
    title: "Waitlists unlock spaces",
    description: "A signup or waitlist interaction unlocks access to installations or special rooms.",
    imageSrc: "https://api.grove.storage/916e03230f0f6c2d7edf42af87a52c8eaa6586b269dd27cd3936b4724296f02f",
    imageAlt: "AXIS waitlist access mechanic",
  },
  {
    color: "#05010c",
    label: "Example Mechanic",
    title: "Wallet interactions",
    description: "Wallet actions distribute onchain collectibles live during the event.",
    imageSrc: "https://api.grove.storage/13244da9ae9cba867fa86f37805b8e8131b8b3c0a950da0d81e928b8e5811c01",
    imageAlt: "AXIS wallet interaction mechanic",
  },
];

export default function DevSubmitPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-6">
        <PillNav
          logo="https://api.grove.storage/7d761b6aa971a268ce8de9c9c3eddc26e5948a1d6845d39894c726b866967e3f"
          logoAlt="AXIS logo"
          items={publicNavItems}
          activeHref="/#submit"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#000"
          pillColor="#fff"
          hoveredPillTextColor="#000"
          pillTextColor="#000"
          initialLoadAnimation={false}
        />
      </div>

      <main className="relative overflow-x-hidden">
        <section className="relative isolate px-6 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-12">
          <div className="pointer-events-none absolute inset-0 opacity-80">
            <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_60%)]" />
            <div className="absolute left-0 top-32 h-80 w-80 rounded-full bg-white/6 blur-3xl" />
            <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-slate-300/8 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-10 flex items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70 transition hover:border-white/30 hover:text-white"
              >
                Back to AXIS<span className="copy-mark">©</span>
              </Link>
              <div className="text-right text-[10px] uppercase tracking-[0.32em] text-white/40">
                /devsubmit
              </div>
            </div>

            <div className="mb-12 max-w-3xl">
              <p className="mb-4 text-xs uppercase tracking-[0.34em] text-white/58">
                Build For The AXIS<span className="copy-mark">©</span> Network
              </p>
              <h1 className="max-w-2xl text-5xl uppercase leading-none sm:text-6xl lg:text-7xl">
                Submit your product for real users, attendees, and collaborators.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                This lane is for developers and digital builders who want to test products in live event environments,
                observe real behavior, and get direct feedback from the AXIS<span className="copy-mark">©</span>{" "}
                ecosystem.
              </p>
            </div>

            <div className="mb-16">
              <MagicBento
                cards={bentoCards}
                className="magic-bento-card--detail"
                textAutoHide={false}
                enableTilt
                enableMagnetism={false}
                glowColor="205, 214, 223"
                spotlightRadius={260}
              />
            </div>
          </div>
        </section>

        <section className="relative">
          <SubmissionForm variant="dev" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
