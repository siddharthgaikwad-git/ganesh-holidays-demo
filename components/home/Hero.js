"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { contact } from "@/lib/contact";

/* ---------- Icons ---------- */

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
            <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.39-1.67a11.82 11.82 0 0 0 5.55 1.39h.01c6.53 0 11.84-5.31 11.84-11.84a11.78 11.78 0 0 0-3.41-8.4ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.22 5.1 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
    );
}

function PinIcon() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
                fillRule="evenodd"
                d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7.13 11.39 7.43 11.65.34.29.84.29 1.18 0 .3-.26 7.43-6.4 7.43-11.65 0-4.42-3.58-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
            />
        </svg>
    );
}

function CalendarIcon() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1zm13 8H4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9z" />
        </svg>
    );
}

function UsersIcon() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.33 0-7 1.67-7 4v2h14v-2c0-2.33-3.67-4-7-4zm7.5-2a3.5 3.5 0 1 0-1.2-6.8 5.98 5.98 0 0 1 0 6.6c.38.13.78.2 1.2.2zm.5 2.1c1.9.5 5 1.85 5 3.9v2h-4v-2c0-1.5-.4-2.8-1-3.9z" />
        </svg>
    );
}

function ChevronDown() {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
        </svg>
    );
}

/* ---------- Form field wrapper (label is linked to its input via htmlFor) ---------- */

function Field({ id, label, icon, chevron = false, children }) {
    return (
        <div className="relative rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 transition hover:bg-white/15 focus-within:border-[#FF8500] focus-within:bg-white/15 focus-within:ring-2 focus-within:ring-[#FF8500]/40">
            <label htmlFor={id} className="block text-xs font-semibold text-white/80">
                {label}
            </label>
            <div className="mt-0.5 flex items-center gap-2">
                <span className="shrink-0 text-orange-300">{icon}</span>
                {children}
            </div>
            {chevron && (
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70">
                    <ChevronDown />
                </span>
            )}
        </div>
    );
}

// text-base on mobile prevents iOS Safari from zooming the page on focus.
// [color-scheme:dark] makes the date picker icon and dropdown lists dark-theme friendly.
const inputClass =
    "w-full cursor-pointer bg-transparent text-base font-semibold text-white outline-none [color-scheme:dark] md:text-sm";

/* ---------- Component ---------- */

export default function Hero() {
    const [pickup, setPickup] = useState("");
    const [date, setDate] = useState("");
    // Default must match one of the option values below
    const [passengers, setPassengers] = useState("1-4");

    const handleEnquiry = (e) => {
        e.preventDefault();
        const message = `Hello YatraGo!

I want to enquire about a tour.

Pickup Location: ${pickup}
Travel Date: ${date || "Flexible"}
Passengers: ${passengers}

Please share available cabs, tour packages, and best pricing.`;

        const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(whatsappLink, "_blank", "noopener,noreferrer");
    };

    return (
        /*
          Height: the hero fills exactly the visible screen below the navbar
          (100svh minus the 69px navbar). On desktop it is capped at 720px so it
          doesn't get too tall on big monitors. If your navbar height ever changes,
          update the 69px in both places.
        */
        <section
            id="hero"
            className="relative isolate flex min-h-[100svh] lg:min-h-[min(100svh,789px)] flex-col overflow-hidden bg-[#0D1326] lg:min-h-[min(calc(100svh_-_69px),720px)]"
        >
            {/* Background image */}
            <Image
                src="/images/trimbakeshwar.webp"
                alt="Trimbakeshwar Temple, Nashik"
                fill
                priority
                sizes="100vw"
                className="-z-20 object-cover object-[65%_center] lg:object-right"
            />

            {/* Mobile: dark at the top for the heading, lighter at the bottom so the glass form shows.
                Desktop: dark on the left. */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0D1326]/90 via-[#0D1326]/75 to-[#0D1326]/70 lg:bg-linear-to-r lg:from-[#0D1326] lg:via-[#0D1326]/85 lg:to-transparent" />

            {/* Top: badge, heading, copy. Takes the free space and centres itself in it. */}
            <div className="flex flex-1 items-center">
                <div className="mx-auto w-full max-w-7xl px-5 pt-24 pb-10 md:px-8 md:py-10">
                    <div className="max-w-2xl lg:max-w-3xl xl:max-w-4xl">
                        <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur-md md:text-sm">
                            Nashik&apos;s Trusted Travel Partner
                        </span>

                        {/* Keeps the search keywords in the H1 (good for SEO) */}
                        <h1 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-amber-500 [text-wrap:balance] sm:text-5xl lg:leading-[1.15] xl:text-6xl">
                            Nashik Darshan, Trimbakeshwar &amp; <br /> Shirdi Tours
                        </h1>

                        <p className="mt-4 max-w-lg text-[17px] leading-7 text-gray-200 sm:text-lg">
                            Devotion and comfort, without the travel stress. Comfortable
                            cabs, custom tour packages and local support.
                        </p>

                        {/* Real trust signals (Google rating, trip count) can go here later,
                            but only with real numbers. */}

                        <Link
                            href="/tours"
                            className="mt-5 inline-flex items-center gap-1.5 rounded-lg py-1 text-sm font-semibold text-orange-300 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1326]"
                        >
                            Browse all tour packages
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom: booking deck (glass) */}
            <div className="mx-auto w-full max-w-7xl px-5 pb-6 md:px-8 md:pb-8">
                <form
                    onSubmit={handleEnquiry}
                    className="rounded-2xl border border-white/20 bg-[#0D1326]/90 p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-[#0D1326]/65 md:rounded-3xl md:p-4"
                >
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_1.1fr_1.4fr] lg:items-center">
                        <Field id="pickup" label="Pickup from" icon={<PinIcon />} chevron>
                            <select
                                id="pickup"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                required
                                className={`${inputClass} appearance-none pr-6`}
                            >
                                <option value="" disabled className="bg-[#0D1326] text-white">
                                    Select location
                                </option>

                                <option value="Nashik City / Station" className="bg-[#0D1326] text-white">
                                    Nashik City / Station
                                </option>

                                <option value="Trimbakeshwar" className="bg-[#0D1326] text-white">
                                    Trimbakeshwar
                                </option>

                                <option value="Shirdi (Temple / Airport)" className="bg-[#0D1326] text-white">
                                    Shirdi (Temple / Airport)
                                </option>

                                <option value="Igatpuri / Kasara" className="bg-[#0D1326] text-white">
                                    Igatpuri / Kasara
                                </option>

                                <option value="Mumbai / Pune (Outstation)" className="bg-[#0D1326] text-white">
                                    Mumbai / Pune (Outstation)
                                </option>
                            </select>
                        </Field>

                        <Field id="travel-date" label="Travel date" icon={<CalendarIcon />}>
                            <input
                                id="travel-date"
                                type="date"
                                value={date}
                                min={undefined}
                                onChange={(e) => setDate(e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field id="passengers" label="Passengers" icon={<UsersIcon />} chevron>
                            <select
                                id="passengers"
                                value={passengers}
                                onChange={(e) => setPassengers(e.target.value)}
                                className={`${inputClass} appearance-none pr-6`}
                            >
                                <option value="1-4" className="bg-[#0D1326] text-white">
                                    1–4 Persons (Sedan)
                                </option>

                                <option value="5-7" className="bg-[#0D1326] text-white">
                                    5–7 Persons (Ertiga / Innova)
                                </option>

                                <option value="8-13" className="bg-[#0D1326] text-white">
                                    8–13 Persons (Tempo Traveller)
                                </option>

                                <option value="14+" className="bg-[#0D1326] text-white">
                                    14+ Persons (Mini Bus)
                                </option>
                            </select>
                        </Field>

                        {/* Darker green so white text passes contrast (#25D366 is only ~2:1) */}
                        <button
                            type="submit"
                            className="flex h-[58px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F7A43] px-6 text-base font-bold text-white shadow-lg transition duration-150 hover:bg-[#0C6538] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A43] focus-visible:ring-offset-2"
                        >
                            <WhatsAppIcon size={22} />
                            <span>Check Fare &amp; Availability</span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}