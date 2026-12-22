
"use client";

import { useState } from "react";
import { contact } from "@/lib/contact";

const seats = {
    upper: {
        label: "वरची सीट",
        price: 15999,
    },
    lower: {
        label: "खालची सीट",
        price: 14999,
    },
};

const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

const inputClass =
    "mt-1.5 w-full rounded-lg border border-[#E5D9DE] bg-white px-3.5 py-3 text-base text-[#3F3F44] outline-none transition focus:border-[#8E1F4F] focus:ring-2 focus:ring-[#C8405F]/20";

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

export default function Hero() {
    const [seat, setSeat] = useState("upper");
    const [people, setPeople] = useState("1");

    const selectedSeat = seats[seat];

    const handleEnquiry = (e) => {
        e.preventDefault();

        const message = `नमस्कार गणेश हॉलिडेज,

मला गुजरात दर्शन यात्रेबद्दल माहिती हवी आहे.

प्रवासाची तारीख: २८ जानेवारी २०२७
सीट: ${selectedSeat.label}
प्रति व्यक्ती किंमत: ${formatPrice(selectedSeat.price)}
प्रवासी संख्या: ${people}

कृपया बुकिंग आणि यात्रेची अधिक माहिती पाठवा.`;

        const whatsappLink =
            `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(
            whatsappLink,
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <section
            id="hero"
            className="relative overflow-hidden bg-[#FBEFF3]"
        >
            <div className="grid min-h-[620px] lg:min-h-[680px] lg:grid-cols-[1.15fr_0.85fr]">

                {/* Left: Tour Introduction */}
                <div className="relative flex items-center overflow-hidden bg-gradient-to-br from-[#5C1233] to-[#8E1F4F] px-5 pb-9 pt-9 text-white sm:px-8 lg:px-12 lg:py-12 xl:px-20">


                    <div className="relative mx-auto w-full max-w-2xl">

                        <p className="text-sm font-semibold tracking-wide text-pink-100 sm:text-base">
                            श्रद्धा • दर्शन • आनंद
                        </p>

                        <h1 className="mt-4 text-4xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                            गुजरात
                            <br />
                            दर्शन यात्रा
                        </h1>

                        <p className="mt-5 max-w-lg text-lg leading-8 text-white/90 sm:text-xl">
                            गुजरातमधील पवित्र स्थळे आणि सुंदर पर्यटनस्थळांची
                            एक अविस्मरणीय सहल.
                        </p>

                        <div className="mt-9 space-y-5 border-t border-white/20 pt-7">

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-pink-200">
                                    प्रस्थान
                                </p>
                                <p className="mt-1 text-lg font-bold sm:text-xl">
                                    गुरुवार, २८ जानेवारी २०२७
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-5">

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-pink-200">
                                        कालावधी
                                    </p>
                                    <p className="mt-1 font-semibold">
                                        ९ ते १० दिवस
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-pink-200">
                                        प्रस्थान ठिकाण
                                    </p>
                                    <p className="mt-1 font-semibold">
                                        केसनंद, पुणे
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>

                {/* Right: Booking Card */}
               <div className="flex items-center justify-center px-5 py-8 sm:px-8 lg:px-10 lg:py-12">

                    <form
                        onSubmit={handleEnquiry}
                        className="w-full max-w-md rounded-2xl border border-[#EAD7DF] bg-white p-5 shadow-[0_12px_40px_rgba(70,20,42,0.10)] sm:p-7"
                    >

                        <div className="border-b border-[#EEE5E9] pb-3">

                            <p className="text-sm font-semibold text-[#8E1F4F]">
                                गुजरात दर्शन २०२७
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold text-[#3F3F44]">
                                तुमची सीट निवडा
                            </h2>

                            <p className="mt-1 text-sm text-[#77777D]">
                                तुमच्या पसंतीनुसार सीट निवडा.
                            </p>

                        </div>

                        {/* Seat Selection */}
                        <div className="mt-5 space-y-3">

                            <label className="block cursor-pointer">
                                <input
                                    type="radio"
                                    name="seat"
                                    value="upper"
                                    checked={seat === "upper"}
                                    onChange={() => setSeat("upper")}
                                    className="sr-only"
                                />

                                <div
                                    className={`flex items-center justify-between rounded-xl border p-4 transition ${seat === "upper"
                                            ? "border-[#8E1F4F] bg-[#FBEFF3]"
                                            : "border-[#E5D9DE] hover:border-[#C8405F]"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${seat === "upper"
                                                ? "border-[#8E1F4F]"
                                                : "border-[#B9AEB3]"
                                            }`}>
                                            {seat === "upper" && (
                                                <span className="h-2.5 w-2.5 rounded-full bg-[#8E1F4F]" />
                                            )}
                                        </span>

                                        <span className="font-semibold text-[#3F3F44]">
                                            वरची सीट
                                        </span>
                                    </div>

                                    <span className="text-lg font-extrabold text-[#8E1F4F]">
                                        ₹१५,९९९
                                    </span>
                                </div>
                            </label>

                            <label className="block cursor-pointer">
                                <input
                                    type="radio"
                                    name="seat"
                                    value="lower"
                                    checked={seat === "lower"}
                                    onChange={() => setSeat("lower")}
                                    className="sr-only"
                                />

                                <div
                                    className={`flex items-center justify-between rounded-xl border p-4 transition ${seat === "lower"
                                            ? "border-[#8E1F4F] bg-[#FBEFF3]"
                                            : "border-[#E5D9DE] hover:border-[#C8405F]"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${seat === "lower"
                                                ? "border-[#8E1F4F]"
                                                : "border-[#B9AEB3]"
                                            }`}>
                                            {seat === "lower" && (
                                                <span className="h-2.5 w-2.5 rounded-full bg-[#8E1F4F]" />
                                            )}
                                        </span>

                                        <span className="font-semibold text-[#3F3F44]">
                                            खालची सीट
                                        </span>
                                    </div>

                                    <span className="text-lg font-extrabold text-[#8E1F4F]">
                                        ₹१४,९९९
                                    </span>
                                </div>
                            </label>

                        </div>

                        {/* Passenger Count */}
                        <label className="mt-5 block text-sm font-semibold text-[#3F3F44]">
                            प्रवासी संख्या

                            <input
                                type="number"
                                min="1"
                                max="50"
                                required
                                value={people}
                                onChange={(e) => setPeople(e.target.value)}
                                className={inputClass}
                            />
                        </label>

                        {/* Price Summary */}
                        <div className="mt-5 rounded-xl bg-[#FBEFF3] p-4">

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-[#55555B]">
                                    प्रति व्यक्ती
                                </span>

                                <span className="text-xl font-extrabold text-[#8E1F4F]">
                                    {formatPrice(selectedSeat.price)}
                                </span>
                            </div>

                            <div className="mt-2 flex items-center justify-between text-sm">
                                <span className="text-[#55555B]">
                                    बुकिंग ॲडव्हान्स
                                </span>
                                <span className="font-bold text-[#3F3F44]">
                                    ₹५,०००
                                </span>
                            </div>

                        </div>

                        {/* WhatsApp CTA */}
                        <button
                            type="submit"
                            className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F7A43] px-5 py-4 text-base font-bold text-white transition hover:bg-[#096B3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A43] focus-visible:ring-offset-2 active:scale-[0.99]"
                        >
                            <WhatsAppIcon size={21} />
                            WhatsApp वर चौकशी करा
                        </button>

                        <p className="mt-3 text-center text-xs leading-5 text-[#85858A]">
                            अधिक माहितीसाठी WhatsApp वर संपर्क साधा.
                        </p>

                    </form>
                </div>

            </div>
        </section>
    );
}
