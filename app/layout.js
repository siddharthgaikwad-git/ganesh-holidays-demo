import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import CallNowButton from "@/components/layout/CallNowButton";
import "./globals.css";

// Tuza khara domain ithe taak
const SITE_URL = "https://yatrago.siddharthgaikwad.workers.dev";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "YatraGo | Nashik Tours & Cabs, Trimbakeshwar & Shirdi",
    template: "%s | YatraGo",
  },

  description:
    "Book Nashik, Trimbakeshwar and Shirdi spiritual tours and cab services with YatraGo. Easy enquiry on WhatsApp.",

  openGraph: {
    title: "YatraGo | Nashik Tours & Cabs",
    description:
      "Spiritual tours and cab services in Nashik, Trimbakeshwar and Shirdi.",
    siteName: "YatraGo",
    locale: "en_IN",
    type: "website",
    // image app/opengraph-image.jpg war'un apoap yeil
  },

  twitter: {
    card: "summary_large_image",
    title: "YatraGo | Nashik Tours & Cabs",
    description:
      "Spiritual tours and cab services in Nashik, Trimbakeshwar and Shirdi.",
  },

  robots: { index: true, follow: true },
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