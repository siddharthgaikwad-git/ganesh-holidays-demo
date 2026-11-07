import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { contact } from "@/lib/contact";
import { tours } from "@/data/tours";
import ContactForm from "@/components/contact/ContactForm";
import Footer from "@/components/layout/Footer";

/* Server component, so it can export metadata (the old "use client" page could not).
   The interactive form lives in components/contact/ContactForm.js */

export const metadata = {
    title: "Contact Us",
    description:
        "Contact YatraGo for Nashik, Trimbakeshwar and Shirdi cab tours. Call, WhatsApp or send an enquiry.",
};

/* ---------- Business info (update here if anything changes) ---------- */

const business = {
    address: contact?.address || "",
    hours: contact?.hours || "",
};

const serviceAreas = ["Nashik", "Trimbak", "Shirdi", "Saptashrungi", "Igatpuri"];

/* ---------- Helpers ---------- */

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

// 919876543210 -> +91 98765 43210
function formatPhone(digits) {
    if (digits.length === 12 && digits.startsWith("91")) {
        return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
    }
    return `+${digits}`;
}

const tones = {
    purple: "bg-[#F1EFFF] text-[#5141C8]",
    green: "bg-emerald-50 text-[#0F7A43]",
    orange: "bg-orange-50 text-[#C25E00]",
};

function DetailRow({ icon: Icon, title, tone, href, external, children }) {
    const content = (
        <>
            <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
            >
                <Icon className="h-5 w-5" aria-hidden="true" />
            </span>

            <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#101936]">
                    {title}
                </span>
                <span className="mt-0.5 block break-words text-sm leading-6 text-gray-600">
                    {children}
                </span>
            </span>
        </>
    );

    const base = "-mx-2 flex items-start gap-3 rounded-xl p-2";

    if (!href) return <div className={base}>{content}</div>;

    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`${base} transition hover:bg-gray-50 ${focusRing}`}
        >
            {content}
        </a>
    );
}

/* ---------- Data ---------- */

const phoneDigits = String(contact?.phone || "").replace(/\D/g, "");
const whatsappDigits = String(contact?.whatsapp || contact?.phone || "").replace(
    /\D/g,
    ""
);

const tourList = Array.isArray(tours) ? tours : Object.values(tours);
const tourOptions = [
    ...tourList.map((t) => t.title).filter(Boolean),
    "Custom Tour",
];

const mapsUrl = contact?.mapsUrl || "";

/* ---------- Page ---------- */

export default function ContactPage() {
    return (
        <main id="main-content" className="min-h-screen bg-[#F7F7FC]">
            {/* Banner */}
            <section className="relative h-36 overflow-hidden sm:h-40">
                <Image
                    src="/images/contact-banner.jpg"
                    alt="contact"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#101936]/95 via-[#101936]/70 to-[#101936]/20" />

                <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-10">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">
                        Contact Us
                    </h1>

                    <p className="mt-2 text-sm text-white/90 sm:text-base">
                        Have a query or want to book a tour? Get in touch with us.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
                <div className="grid overflow-hidden rounded-2xl border border-[#E9E7F2] bg-white shadow-sm lg:grid-cols-[1fr_1.2fr_1fr]">
                    {/* Contact details */}
                    <div className="border-b border-[#EAE8F2] p-6 lg:border-b-0 lg:border-r">
                        <h2 className="mb-5 text-lg font-bold text-[#101936]">
                            Contact Details
                        </h2>

                        <div className="space-y-2">
                            {phoneDigits && (
                                <DetailRow
                                    icon={Phone}
                                    title="Call Us"
                                    tone="purple"
                                    href={`tel:+${phoneDigits}`}
                                >
                                    {formatPhone(phoneDigits)}
                                </DetailRow>
                            )}

                            {whatsappDigits && (
                                <DetailRow
                                    icon={WhatsAppIcon}
                                    title="WhatsApp"
                                    tone="green"
                                    href={`https://wa.me/${whatsappDigits}`}
                                    external
                                >
                                    {formatPhone(whatsappDigits)}
                                </DetailRow>
                            )}

                            {contact?.email && (
                                <DetailRow
                                    icon={Mail}
                                    title="Email"
                                    tone="purple"
                                    href={`mailto:${contact.email}`}
                                >
                                    {contact.email}
                                </DetailRow>
                            )}

                            <DetailRow icon={MapPin} title="Our Address" tone="orange">
                                {business.address}
                            </DetailRow>

                            <DetailRow icon={Clock} title="Service Timing" tone="orange">
                                {business.hours}
                            </DetailRow>
                        </div>
                    </div>

                    {/* Enquiry form */}
                    <div className="border-b border-[#EAE8F2] p-6 lg:border-b-0 lg:border-r">
                        <h2 className="mb-5 text-lg font-bold text-[#101936]">
                            Send an Enquiry
                        </h2>

                        <ContactForm
                            whatsappNumber={whatsappDigits}
                            tourOptions={tourOptions}
                        />
                    </div>

                    {/* Location + service area */}
                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-bold text-[#101936]">
                            Our Location
                        </h2>

                        <div className={`relative h-52 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 ${focusRing}`}>
                            <iframe
                                title="YatraGo location on Google Maps"
                                src={contact.mapEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <a
                            href={contact.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#5141C8] transition hover:text-[#C25E00]"
                        >
                            <MapPin size={16} />
                            Get Directions ↗
                        </a>

                        <h2 className="mt-6 text-lg font-bold text-[#101936]">
                            Service Area
                        </h2>

                        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-3">
                            {serviceAreas.map((area) => (
                                <li
                                    key={area}
                                    className="flex items-center gap-1.5 text-sm text-gray-700"
                                >
                                    <MapPin
                                        size={15}
                                        className="text-[#C25E00]"
                                        aria-hidden="true"
                                    />
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>
            <Footer />
        </main>
    );
}