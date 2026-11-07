"use client";

import { useState } from "react";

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

// text-base on mobile stops iOS Safari from zooming the page when a field is focused
const fieldClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none transition placeholder:text-gray-500 hover:border-gray-400 focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/25 md:text-sm";

const labelClass = "mb-1.5 block text-sm font-semibold text-[#101936]";

export default function ContactForm({ whatsappNumber, tourOptions = [] }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        tour: "",
        message: "",
    });

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((previous) => ({ ...previous, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (!whatsappNumber) return;

        const message = [
            "Hi YatraGo, I want to enquire about a tour.",
            "",
            `Name: ${form.name.trim()}`,
            `Phone: ${form.phone.trim()}`,
            `Tour: ${form.tour}`,
            `Message: ${form.message.trim() || "No additional message"}`,
        ].join("\n");

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            message
        )}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="contact-name" className={labelClass}>
                    Your name
                </label>
                <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Patil"
                    autoComplete="name"
                    required
                    className={fieldClass}
                />
            </div>

            <div>
                <label htmlFor="contact-phone" className={labelClass}>
                    Phone number
                </label>
                <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 98765 43210"
                    autoComplete="tel"
                    required
                    pattern="[0-9+ \-]{10,15}"
                    title="Enter a valid phone number (10 to 15 digits)"
                    className={fieldClass}
                />
            </div>

            <div>
                <label htmlFor="contact-tour" className={labelClass}>
                    Tour
                </label>
                <select
                    id="contact-tour"
                    name="tour"
                    value={form.tour}
                    onChange={handleChange}
                    required
                    className={`${fieldClass} ${
                        form.tour ? "text-gray-900" : "text-gray-500"
                    }`}
                >
                    <option value="" disabled>
                        Select a tour
                    </option>
                    {tourOptions.map((option) => (
                        <option key={option} value={option} className="text-gray-900">
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="contact-message" className={labelClass}>
                    Message <span className="font-normal text-gray-500">(optional)</span>
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Travel date, number of people, pickup location..."
                    rows={3}
                    className={`${fieldClass} resize-none`}
                />
            </div>

            <button
                type="submit"
                disabled={!whatsappNumber}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F7A43] px-5 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#0C6538] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A43] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 md:text-sm"
            >
                <WhatsAppIcon className="h-5 w-5" />
                Send on WhatsApp
            </button>
        </form>
    );
}