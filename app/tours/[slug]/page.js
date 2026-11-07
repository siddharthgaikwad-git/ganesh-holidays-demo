import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TourGallery from "@/components/tours/TourGallery";
import {
  ArrowLeft,
  Clock,
  Car,
  MapPin,
  Compass,
  CheckCircle2,
  XCircle,
  PhoneCall,
} from "lucide-react";
import { tours } from "@/data/tours";
import { contact } from "@/lib/contact";
import { Suspense } from "react";

/* ---------- Helpers ---------- */

const tourList = Array.isArray(tours) ? tours : Object.values(tours);
const getTour = (slug) => tourList.find((t) => t.slug === slug);

// Works whether the data has "2,499", 2499 or "₹2,499"
function formatPrice(price) {
  if (price === undefined || price === null || price === "") return "On request";
  if (typeof price === "number") return `₹${price.toLocaleString("en-IN")}`;
  const s = String(price).trim();
  if (!/\d/.test(s)) return s; // e.g. "On Request"
  return /^(₹|rs\.?|inr)/i.test(s) ? s : `₹${s}`;
}

// 919876543210 -> +91 98765 43210
function formatPhone(digits) {
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2";

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.39-1.67a11.82 11.82 0 0 0 5.55 1.39h.01c6.53 0 11.84-5.31 11.84-11.84a11.78 11.78 0 0 0-3.41-8.4ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.22 5.1 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/* ---------- Static params + SEO metadata ---------- */

export function generateStaticParams() {
  return tourList.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tour = getTour(slug);

  if (!tour) return { title: "Tour not found" };

  const description =
    tour.description ||
    `${tour.title}${tour.duration ? ` (${tour.duration})` : ""} with YatraGo, Nashik's cab and tour service. Get a quote on WhatsApp.`;

  const image = tour.images?.[0];

  return {
    title: tour.title,
    description,
    openGraph: {
      title: `${tour.title} | YatraGo`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

/* ---------- Page ---------- */

export default function TourDetailsPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" />}>
      <TourDetailsContent params={params} />
    </Suspense>
  );
}

async function TourDetailsContent({ params }) {
  const { slug } = await params;
  const tour = getTour(slug);

  // Real 404 (not a 200 page that says "not found"); the UI lives in not-found.js
  if (!tour) notFound();

  const price = formatPrice(tour.price);
  const primaryImage = tour.images?.[0] || "/images/placeholder-tour.webp";
  const galleryImages = tour.images?.slice(1, 5) ?? [];
  const highlights = tour.highlights ?? [];
  const itinerary = tour.itinerary ?? [];
  const inclusions = tour.inclusions ?? [];
  const exclusions = tour.exclusions ?? [];

  const phoneDigits = contact?.phone
    ? String(contact.phone).replace(/\D/g, "")
    : "";

  const whatsappMessage = [
    "Hello YatraGo!",
    "",
    "I want to book / get a quote for:",
    `*${tour.title}*`,
    tour.duration ? `Duration: ${tour.duration}` : null,
    `Starting Price: ${price}`,
    "",
    "Please share available cab options, darshan guidelines, and driver details.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // Only facts that come from the tour data (or neutral fallbacks)
  const specs = [
    { icon: Clock, label: "Duration", value: tour.duration || "On request" },
    { icon: Car, label: "Vehicle", value: tour.vehicle || "As per group size" },
    { icon: MapPin, label: "Pickup", value: tour.pickup || "Confirm on WhatsApp" },
    { icon: Compass, label: "Tour type", value: tour.category || "Local tour" },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-28 lg:pb-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-gray-200/80 bg-white"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/tours"
            className={`inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-600 transition hover:text-[#101936] ${focusRing}`}
          >
            <ArrowLeft size={16} />
            Back to All Tours
          </Link>

          {tour.category && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="hidden sm:inline">Tours</span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#101936]">{tour.category}</span>
            </div>
          )}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Title + price */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl lg:text-4xl">
            {tour.title}
          </h1>

          <div className="md:text-right">
            <p className="text-xs font-medium text-gray-500">Starting from</p>
            <p className="text-2xl font-black text-[#C25E00] sm:text-3xl">
              {price}
            </p>
          </div>
        </div>

        {/* 2-column layout */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]">
          {/* Left column */}
          <div className="space-y-8">
            {/* Gallery */}
            <section aria-label="Photos" className="space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gray-200 shadow-sm sm:aspect-[16/9]">
                <Image
                  src={primaryImage}
                  alt={tour.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover transition-transform duration-300 motion-safe:hover:scale-105"
                />
              </div>

              {galleryImages.length > 0 && (
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {galleryImages.map((image, idx) => (
                    <div
                      key={`${image}-${idx}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 ring-1 ring-black/5"
                    >
                      <Image
                        src={image}
                        alt={`${tour.title} view ${idx + 2}`}
                        fill
                        sizes="(max-width: 768px) 25vw, 15vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:grid-cols-4">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#C25E00]">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-500">{label}</p>
                    <p className="text-sm font-bold text-[#101936]">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            {highlights.length > 0 && (
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#101936]">
                  Tour Highlights &amp; Key Stops
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-sm text-gray-700"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#0F7A43]"
                      />
                      <span className="font-medium leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Itinerary */}
            {itinerary.length > 0 && (
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#101936]">
                  Day Schedule &amp; Sightseeing Route
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Times can be customized based on your temple darshan or arrival
                  schedule.
                </p>

                {/* Circle is 32px wide, so the line sits at 15px (its centre) */}
                <ol className="relative mt-6 space-y-6 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-0.5 before:bg-gray-200">
                  {itinerary.map((step, idx) => (
                    <li
                      key={`${step.time}-${idx}`}
                      className="relative flex items-start gap-4"
                    >
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#FF8500] bg-white text-xs font-black text-[#C25E00] shadow-sm">
                        {idx + 1}
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        {step.time && (
                          <span className="inline-block rounded-md bg-orange-50 px-2 py-0.5 text-xs font-bold text-[#C25E00]">
                            {step.time}
                          </span>
                        )}
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-gray-800">
                          {step.activity}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Inclusions / exclusions (only what exists in the data) */}
            {(inclusions.length > 0 || exclusions.length > 0) && (
              <section className="grid gap-4 sm:grid-cols-2">
                {inclusions.length > 0 && (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <CheckCircle2 size={18} />
                      <h3 className="text-sm font-bold uppercase tracking-wide">
                        What&apos;s Included
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-sm font-medium text-gray-700"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-emerald-600"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {exclusions.length > 0 && (
                  <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5">
                    <div className="flex items-center gap-2 text-rose-800">
                      <XCircle size={18} />
                      <h3 className="text-sm font-bold uppercase tracking-wide">
                        What&apos;s Excluded
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {exclusions.map((exc) => (
                        <li
                          key={exc}
                          className="flex items-start gap-2 text-sm font-medium text-gray-700"
                        >
                          <XCircle
                            size={15}
                            className="mt-1 shrink-0 text-rose-500"
                          />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right column: sticky booking card (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4 rounded-3xl border border-gray-200/90 bg-white p-6 shadow-xl shadow-gray-200/40">
              <div className="border-b border-gray-100 pb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Starting from
                </p>
                <p className="mt-1 text-3xl font-black text-[#101936]">{price}</p>
                {/* Optional: add priceNote to the tour data, e.g. "Per vehicle" */}
                {tour.priceNote && (
                  <p className="mt-1 text-xs text-gray-600">{tour.priceNote}</p>
                )}
              </div>

              {inclusions.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Includes
                  </p>
                  <ul className="mt-2 space-y-2 text-sm font-medium text-gray-700">
                    {inclusions.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0F7A43]"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0F7A43] text-sm font-bold text-white shadow-md transition hover:bg-[#0C6538] active:scale-[0.98] ${focusRing}`}
              >
                <WhatsAppIcon />
                Book or Enquire on WhatsApp
              </a>

              {phoneDigits && (
                <a
                  href={`tel:+${phoneDigits}`}
                  className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-[#101936] transition hover:bg-gray-50 ${focusRing}`}
                >
                  <PhoneCall size={15} className="text-gray-500" />
                  Call {formatPhone(phoneDigits)}
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile / tablet sticky bar: price + call + WhatsApp */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <div className="shrink-0">
            <span className="block text-xs font-semibold text-gray-500">
              Starts at
            </span>
            <span className="text-lg font-black leading-tight text-[#C25E00]">
              {price}
            </span>
          </div>

          {phoneDigits && (
            <a
              href={`tel:+${phoneDigits}`}
              aria-label="Call YatraGo"
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#101936] transition active:scale-[0.97] ${focusRing}`}
            >
              <PhoneCall size={18} />
            </a>
          )}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F7A43] px-4 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] ${focusRing}`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}