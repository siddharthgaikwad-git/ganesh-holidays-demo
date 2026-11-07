"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { contact } from "@/lib/contact";
import useHideOnHero from "@/hooks/useHideOnHero";

export default function CallNowButton() {
  const pathname = usePathname();

  // false while the hero is on screen, true once it scrolls out (and on pages without a hero)
  const visible = useHideOnHero();

  // The contact page already has call / WhatsApp rows and a submit button at the bottom,
  // so the floating button would only get in the way there.
  if (pathname === "/contact") return null;

  // Tour detail pages (/tours/some-tour) have their own sticky bottom bar with a call
  // button on mobile and tablet, so the floating button would sit on top of it there.
  const hasOwnMobileBar = pathname?.startsWith("/tours/");

  return (
    <a
      href={`tel:+${contact.phone}`}
      aria-label="Call YatraGo now"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#5141C8] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#5141C8]/30 transition-[opacity,transform,visibility,background-color] duration-300 hover:bg-[#4032B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] focus-visible:ring-offset-2 motion-reduce:transition-none md:bottom-8 md:right-8 ${
        hasOwnMobileBar ? "max-lg:hidden" : ""
      } ${
        visible
          ? "visible translate-y-0 opacity-100 motion-safe:hover:-translate-y-1"
          : "pointer-events-none invisible translate-y-4 opacity-0"
      }`}
    >
      {/* Animated Phone Icon */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
        <span className="absolute inset-0 rounded-full bg-white/20 motion-safe:animate-ping" />

        <Phone
          size={18}
          className="relative z-10 motion-safe:animate-[wiggle_1.5s_ease-in-out_infinite]"
        />
      </span>

      <span className="whitespace-nowrap">Call Now</span>
    </a>
  );
}