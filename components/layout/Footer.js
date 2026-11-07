
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/contact";
import CopyrightYear from "@/components/layout/CopyrightYear";
import Image from "next/image";

const popularTours = [
    { name: "Nashik Darshan", href: "/tours/nashik-darshan" },
    { name: "Trimbakeshwar Darshan", href: "/tours/trimbakeshwar-darshan" },
    { name: "Nashik + Shirdi", href: "/tours/nashik-shirdi" },
    { name: "Trimbak + Anjaneri", href: "/tours/trimbak-anjaneri" },
];

const whatsappMessage =
    "Hi, I want to enquire about your tours and cab services.";

const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
)}`;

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

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-[#101936] text-white">
            {/* Decorative Background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#5141C8]/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-16 lg:px-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <Image
                                src="/icon.svg"
                                alt="icon"
                                width={32}
                                height={32}
                                priority
                                unoptimized
                                className="relative h-10 w-10"
                            />

                            <span className="text-2xl font-extrabold tracking-tight ">
                                Yatra<span className="text-[#FF8500]">Go</span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
                            Explore Nashik, Trimbakeshwar and nearby destinations with
                            comfortable tours and reliable cab services.
                        </p>

                        {/* WhatsApp Button */}
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Enquire about YatraGo tours and cab services on WhatsApp"
                            className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1DA851] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <WhatsAppIcon size={19} />
                            Plan Your Trip
                        </a>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold tracking-wide text-white">
                            Quick Links
                        </h3>

                        <ul className="mt-5 space-y-3.5 text-sm text-white/60">
                            <li>
                                <Link
                                    href="/"
                                    className="transition-colors hover:text-[#FF8500]"
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/tours"
                                    className="transition-colors hover:text-[#FF8500]"
                                >
                                    All Tours
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/contact"
                                    className="transition-colors hover:text-[#FF8500]"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Popular Tours */}
                    <div>
                        <h3 className="text-sm font-bold tracking-wide text-white">
                            Popular Tours
                        </h3>

                        <ul className="mt-5 space-y-3.5 text-sm text-white/60">
                            {popularTours.map((tour) => (
                                <li key={tour.href}>
                                    <Link
                                        href={tour.href}
                                        className="group inline-flex items-center gap-1 transition-colors hover:text-[#FF8500]"
                                    >
                                        {tour.name}

                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold tracking-wide text-white">
                            Get in Touch
                        </h3>

                        <ul className="mt-5 space-y-4 text-sm text-white/60">
                            <li className="flex items-start gap-3">
                                <MapPin
                                    size={18}
                                    className="mt-0.5 shrink-0 text-[#FF8500]"
                                />

                                <span>Nashik, Maharashtra, India</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone size={18} className="shrink-0 text-[#FF8500]" />

                                <a
                                    href={`tel:+${contact.phone}`}
                                    className="break-all transition-colors hover:text-[#FF8500]"
                                >
                                    +{contact.phone}
                                </a>
                            </li>

                            <li className="flex items-start gap-3">
                                <Mail
                                    size={18}
                                    className="mt-0.5 shrink-0 text-[#FF8500]"
                                />

                                <a
                                    href={`mailto:${contact.email}`}
                                    className="break-all transition-colors hover:text-[#FF8500]"
                                >
                                    {contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-white/10 pt-6 md:mt-14">
                    <div className="grid grid-cols-1 gap-4 text-center text-xs text-white/45 md:grid-cols-3 md:items-center">

                        {/* Copyright - Left */}
                        <p className="md:text-left">
                            © <CopyrightYear /> YatraGo. All rights reserved.
                        </p>

                        {/* Developer Credit - Center */}
                        <p className="inline-flex items-center justify-center gap-1.5 font-medium tracking-wide text-white/60">
                            Demo website by

                            <a
                                href="https://siddharthgaikwad.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#FF8500] transition-colors hover:text-[#FFB15C]"
                            >
                                Siddharth Gaikwad
                                <ArrowUpRight size={14} />
                            </a>
                        </p>

                        {/* Tagline - Right */}
                        <p className="font-medium tracking-wide md:text-right">
                            Discover more.
                            <span className="text-[#FF8500]"> Travel better.</span>
                        </p>

                    </div>
                </div>
            </div>
        </footer>
    );
}
