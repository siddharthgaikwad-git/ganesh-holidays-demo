
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import CallNowButton from "@/components/layout/CallNowButton";
import "./globals.css";

const SITE_URL = "https://ganesh-holidays-demo.siddharthgaikwad.workers.dev";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Ganesh Holidays | Gujarat Darshan Tour",
    template: "%s | Ganesh Holidays",
  },

  description:
    "Explore Gujarat Darshan with Ganesh Holidays. Discover beautiful destinations with a comfortable and memorable travel experience. Enquire on WhatsApp.",

  openGraph: {
    title: "Ganesh Holidays | Gujarat Darshan Tour",
    description:
      "Explore Gujarat with Ganesh Holidays. Enquire today for your Gujarat Darshan tour.",
    siteName: "Ganesh Holidays",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ganesh Holidays | Gujarat Darshan",
    description:
      "Explore Gujarat Darshan with Ganesh Holidays.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#101936",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div className="h-17.25" />}>
          <Navbar />
        </Suspense>

        <main id="main-content">{children}</main>

        <Suspense fallback={null}>
          <CallNowButton />
        </Suspense>
      </body>
    </html>
  );
}
