import type { Metadata } from "next";
import HackathonGallery from "@/components/aicreativehackathon/HackathonGallery";

export const metadata: Metadata = {
  title: "AXIS event photo gallery",
  robots: { index: false, follow: false },
};

export default function GalleryPage() {
  return <HackathonGallery />;
}
