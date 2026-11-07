
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { contact } from "@/lib/contact";

// WhatsApp Icon — declared outside the main component
function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.39-1.67a11.82 11.82 0 0 0 5.55 1.39h.01c6.53 0 11.84-5.31 11.84-11.84a11.78 11.78 0 0 0-3.41-8.4ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.22 5.1 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function FinalCTA() {
  const message =
    "Hello YatraGo! I want to plan my Nashik trip. Please share tour packages and pricing.";

  const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="px-5 py-14 md:px-8 md:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#5141C8] via-[#5141C8] to-[#30258F] px-6 py-14 text-center shadow-xl shadow-[#5141C8]/15 md:px-16 md:py-20">

        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[#FF8500]/10 blur-3xl"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
            <MessageCircle size={15} />
            Your Journey Starts Here
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Ready to Explore
            <span className="block text-[#FFB15C]">Nashik?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 md:text-base">
            Discover beautiful destinations, enjoy comfortable rides and
            create unforgettable memories with YatraGo.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send a tour enquiry to YatraGo on WhatsApp"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#FF8500] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#E87500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#5141C8]"
            >
              <WhatsAppIcon size={19} />
              WhatsApp Enquiry
            </a>

            <Link
              href="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Tours
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <p className="mt-6 text-xs text-white/60">
            Tell us your travel dates, pickup point and group size.
          </p>
        </div>
      </div>
    </section>
  );
}
