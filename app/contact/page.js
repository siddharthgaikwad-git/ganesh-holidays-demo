import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { contact } from "@/lib/contact";
import { tours } from "@/data/tours";
import ContactForm from "@/components/contact/ContactForm";
import Footer from "@/components/layout/Footer";

function WhatsAppIcon({ className = "h-5 w-5" }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.39-1.67a11.82 11.82 0 0 0 5.55 1.39h.01c6.53 0 11.84-5.31 11.84-11.84a11.78 11.78 0 0 0-3.41-8.4ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.22 5.1 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
    );
}
export const metadata = {
    title: { absolute: "संपर्क | गणेश हॉलिडेज" },
    description: "गणेश हॉलिडेज, पुणे. गुजरात दर्शन यात्रेच्या चौकशीसाठी संपर्क करा.",
};

const phone = String(contact.phone || "").replace(/\D/g, "");
const whatsapp = String(contact.whatsapp || "").replace(/\D/g, "");

const details = [
    { icon: Phone, title: "फोन करा", text: "+91 98346 93497", href: `tel:+${phone}` },
    { icon: Phone, title: "दुसरा नंबर", text: "+91 90117 98892", href: "tel:+919011798892" },
    { icon: WhatsAppIcon, title: "WhatsApp", text: "Chat with us", href: `https://wa.me/${whatsapp}` },
    { icon: MapPin, title: "पत्ता", text: contact.address },
    { icon: Clock, title: "वेळ", text: contact.hours },
].filter((d) => d.text);

export default function ContactPage() {
    return (
        <main id="main-content" className="min-h-screen bg-[#FBEFF3] text-[#3F3F44]">
            <section className="bg-gradient-to-r from-[#5C1233] to-[#8E1F4F] px-5 py-10 text-center text-white">
                <h1 className="text-3xl font-bold leading-normal sm:text-4xl">संपर्क</h1>
                <p className="mt-1">यात्रेबद्दल प्रश्न असल्यास आमच्याशी बोला.</p>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
                <div className="grid overflow-hidden rounded-2xl border border-[#EAD7DF] bg-white shadow-sm lg:grid-cols-[1fr_1.2fr_1fr]">
                    <div className="space-y-4 border-b border-[#EAD7DF] p-6 lg:border-b-0 lg:border-r">
                        <h2 className="text-lg font-bold text-[#8E1F4F]">संपर्क माहिती</h2>
                        {details.map(({ icon: Icon, title, text, href }) => {
                            const Tag = href ? "a" : "div";
                            return (
                                <Tag key={title} href={href} className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBEFF3] text-[#8E1F4F]">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span>
                                        <span className="block text-sm font-semibold">{title}</span>
                                        <span className="block text-sm text-gray-600">{text}</span>
                                    </span>
                                </Tag>
                            );
                        })}
                    </div>

                    <div className="border-b border-[#EAD7DF] p-6 lg:border-b-0 lg:border-r">
                        <h2 className="mb-5 text-lg font-bold text-[#8E1F4F]">चौकशी पाठवा</h2>
                        <ContactForm
                            whatsappNumber={whatsapp}
                            tourOptions={tours.map((t) => t.title)}
                        />
                    </div>

                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-bold text-[#8E1F4F]">प्रस्थान ठिकाण</h2>
                        <div className="h-52 overflow-hidden rounded-xl border border-gray-200">
                            <iframe
                                title="प्रस्थान ठिकाण, केसनंद पुणे"
                                src={contact.mapEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                        <a
                            href={contact.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-block text-sm font-semibold text-[#8E1F4F]"
                        >
                            दिशा पहा ↗
                        </a>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}