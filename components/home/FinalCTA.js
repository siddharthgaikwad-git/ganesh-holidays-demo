
import { contact } from "@/lib/contact";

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
        "नमस्कार, मला गणेश हॉलिडेजच्या गुजरात दर्शन यात्रेबद्दल अधिक माहिती हवी आहे. कृपया बुकिंग आणि उपलब्ध सीटबद्दल माहिती द्या.";

    const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        message
    )}`;

    return (
        <section
            id="contact"
            className="bg-white px-5 py-14 sm:px-8 md:py-20"
        >
            <div className="mx-auto max-w-6xl bg-[#8E1F4F] px-6 py-12 text-center sm:px-12 sm:py-16">
                <p className="text-sm font-semibold text-white/80">
                    गणेश हॉलिडेज
                </p>

                <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
                    गुजरात दर्शन यात्रेसाठी
                    <span className="block">आजच चौकशी करा</span>
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                    यात्रेची अधिक माहिती, सीटची उपलब्धता आणि
                    बुकिंगसंबंधी माहितीसाठी आमच्याशी संपर्क साधा.
                </p>

                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="गुजरात दर्शन यात्रेसाठी WhatsApp वर चौकशी करा"
                    className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0F7A43] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#096B3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#8E1F4F]"
                >
                    <WhatsAppIcon size={19} />
                    WhatsApp वर चौकशी करा
                </a>
            </div>
        </section>
    );
}
