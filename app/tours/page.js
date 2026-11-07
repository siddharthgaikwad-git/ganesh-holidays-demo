"use client";

import { useState } from "react";
import { tours } from "@/data/tours";
import { contact } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";
import { Clock3, ArrowRight, CalendarDays } from "lucide-react";
import Footer from "@/components/layout/Footer";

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

export default function ToursPage() {
    const whatsappNumber = String(contact?.whatsapp || contact?.phone || "").replace(
        /\D/g,
        ""
    );

    const whatsappLink = whatsappNumber
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hi, I want to plan a custom tour from Nashik."
          )}`
        : null;

    const [activeFilter, setActiveFilter] = useState("All Tours");

    const filters = ["All Tours", "Half Day", "Full Day", "Spiritual"];

    const filteredTours =
        activeFilter === "All Tours"
            ? tours
            : tours.filter((tour) => tour.category === activeFilter);

    return (
        <main className="min-h-screen bg-[#F7F7FC]">
            {/* Header Banner */}
            <section className="relative h-44 overflow-hidden sm:h-52">
                <Image
                    src="/images/tours-banner.jpg"
                    alt="Beautiful destinations around Nashik"
                    fill
                    priority
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#302783]/95 via-[#302783]/70 to-transparent" />

                <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-10">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">
                        Our Tour Packages
                    </h1>

                    <p className="mt-2 max-w-xl text-sm text-white/90 sm:text-base">
                        Explore popular tours from Nashik, Trimbakeshwar, Shirdi and nearby
                        places.
                    </p>
                </div>
            </section>

            {/* Tour Listing */}
            <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
                {/* Filter Pills */}
                <div className="mb-7 flex flex-wrap justify-center gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                                activeFilter === filter
                                    ? "bg-[#5141B8] text-white shadow-md"
                                    : "bg-white text-[#29264A] hover:bg-[#E9E6FF]"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Tour Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredTours.length > 0 ? (
                        filteredTours.map((tour) => (
                            <Link
                                key={tour.slug}
                                href={`/tours/${tour.slug}`}
                                className="group overflow-hidden rounded-2xl border border-[#EAE8F5] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative h-44 overflow-hidden">
                                    <Image
                                        src={tour.image}
                                        alt={tour.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-4">
                                    <h2 className="min-h-10 text-base font-bold leading-5 text-[#24213F]">
                                        {tour.title}
                                    </h2>

                                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                        <Clock3 size={14} />
                                        <span>{tour.duration}</span>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-gray-500">From</p>
                                            <p className="text-base font-bold text-[#F97316]">
                                                {tour.price}
                                            </p>
                                        </div>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5141B8] text-white transition group-hover:bg-[#F97316]">
                                            <ArrowRight size={17} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <p className="col-span-full py-10 text-center text-gray-500">
                            No tours found in this category.
                        </p>
                    )}
                </div>

                {/* Custom Tour CTA */}
                <div className="mt-8 pb-14 flex flex-col gap-5 rounded-2xl border border-[#E9E5FF] bg-gradient-to-r from-[#F0EDFF] to-[#E7E3FF] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                    <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#5141B8] shadow-sm">
                            <CalendarDays size={25} />
                        </span>

                        <div>
                            <h3 className="font-bold text-[#29264A]">
                                Need a Custom tour?
                            </h3>

                            <p className="mt-1 text-sm text-[#5D587D]">
                                We can create a personalized tour for you based on your
                                preferences and schedule. Just reach out to us on WhatsApp and
                                we’ll take care of the rest!
                            </p>
                        </div>
                    </div>

                    {whatsappLink && (
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#5141B8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#403295]"
                        >
                            <WhatsAppIcon className="h-5 w-5" />
                            WhatsApp Now
                        </a>
                    )}
                </div>
            </section>
            <Footer />
        </main>
    );
}