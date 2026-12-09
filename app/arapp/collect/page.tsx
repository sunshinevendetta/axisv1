import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PillNav from "@/components/PillNav";
import ARAppCollectMarketplace from "@/components/arapp/ARAppCollectMarketplace";
import { arappNavItems } from "@/src/lib/navigation";

export const metadata: Metadata = {
  title: "AXIS Collect",
  description: "Episode-based artwork claim rooms for AXIS. Open an episode to see the artworks configured for collection.",
};

export default function CollectPage() {
  return (
    <div className="min-h-screen bg-[#040406] text-white">
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-6">
        <PillNav
          logo="https://api.grove.storage/7d761b6aa971a268ce8de9c9c3eddc26e5948a1d6845d39894c726b866967e3f"
          logoAlt="AXIS logo"
          items={arappNavItems}
          activeHref="/arapp/collect"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#000"
          pillColor="#fff"
          hoveredPillTextColor="#000"
          pillTextColor="#000"
          initialLoadAnimation={false}
        />
      </div>

      <ARAppCollectMarketplace />
      <Footer />
    </div>
  );
}
