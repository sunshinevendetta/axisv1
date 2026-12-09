import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://axis.show"),
  title: {
    default: "AXIS",
    template: "%s | AXIS",
  },
  description: "Unexpected art experiences, digital culture, live episodes, and collectible releases from AXIS.",
  applicationName: "AXIS",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://axis.show",
    siteName: "AXIS",
    title: "AXIS",
    description: "Unexpected art experiences, digital culture, live episodes, and collectible releases from AXIS.",
    images: [
      {
        url: "https://api.grove.storage/7d761b6aa971a268ce8de9c9c3eddc26e5948a1d6845d39894c726b866967e3f",
        width: 1200,
        height: 630,
        alt: "AXIS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AXIS",
    description: "Unexpected art experiences, digital culture, live episodes, and collectible releases from AXIS.",
    images: ["https://api.grove.storage/7d761b6aa971a268ce8de9c9c3eddc26e5948a1d6845d39894c726b866967e3f"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "https://api.grove.storage/ec27890d92136b54872d89604db0b969279064bd6d0efb47ec39d39c3f2932bb", sizes: "any" },
      { url: "https://api.grove.storage/ec27890d92136b54872d89604db0b969279064bd6d0efb47ec39d39c3f2932bb", type: "image/png" },
    ],
    shortcut: ["https://api.grove.storage/ec27890d92136b54872d89604db0b969279064bd6d0efb47ec39d39c3f2932bb"],
    apple: ["https://api.grove.storage/ec27890d92136b54872d89604db0b969279064bd6d0efb47ec39d39c3f2932bb"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="pb-8 font-sans antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
