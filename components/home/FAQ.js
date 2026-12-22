
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "गुजरात दर्शन यात्रा कधी सुरू होणार आहे?",
        answer:
            "या यात्रेचे नियोजित प्रस्थान २८ जानेवारी २०२७ रोजी आहे. प्रवासाचे अंतिम वेळापत्रक आणि इतर माहिती आयोजकांकडून निश्चित करून घ्या.",
    },
    {
        question: "यात्रेचा कालावधी किती दिवसांचा आहे?",
        answer:
            "या यात्रेचा नियोजित कालावधी ९ ते १० दिवसांचा आहे. संपूर्ण प्रवासाचे वेळापत्रक जाणून घेण्यासाठी आयोजकांशी संपर्क साधा.",
    },
    {
        question: "सीटचे दर किती आहेत?",
        answer:
            "वरच्या सीटसाठी ₹१५,९९९ आणि खालच्या सीटसाठी ₹१४,९९९ असे दर सांगण्यात आले आहेत. सीट उपलब्धता आणि अंतिम शुल्क बुकिंगपूर्वी निश्चित करा.",
    },
    {
        question: "यात्रेचे बुकिंग कसे करायचे?",
        answer:
            "WhatsApp द्वारे आयोजकांशी संपर्क साधून उपलब्ध सीट, बुकिंगची रक्कम आणि पेमेंटची पद्धत यांची माहिती घ्या. सर्व तपशील निश्चित झाल्यानंतरच बुकिंग करा.",
    },
    {
        question: "यात्रेमध्ये कोणकोणती ठिकाणे पाहायला मिळतील?",
        answer:
            "गुजरात दर्शन यात्रेतील ठिकाणे आणि दिवसानुसार संपूर्ण प्रवासाचे नियोजन जाणून घेण्यासाठी आयोजकांकडून अधिकृत itinerary मागवा.",
    },
    {
        question: "बुकिंग रद्द केल्यास पैसे परत मिळतील का?",
        answer:
            "बुकिंग रद्द करणे आणि पैसे परत मिळण्याचे नियम आयोजकांकडून आधीच समजून घ्या. बुकिंग करण्यापूर्वी लागू असलेल्या अटी निश्चित करा.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section
            id="faq"
            className="bg-[#FBEFF3] px-5 py-16 sm:px-8 md:py-20"
        >
            <div className="mx-auto max-w-5xl">
                <div className="mb-10">
                    <p className="text-sm font-bold text-[#C8405F]">
                        तुमच्या मनातील प्रश्न
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#8E1F4F] sm:text-3xl">
                        वारंवार विचारले जाणारे प्रश्न
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#55555A]">
                        गुजरात दर्शन यात्रेच्या बुकिंगपूर्वी
                        आवश्यक असलेली माहिती.
                    </p>
                </div>

                <div className="divide-y divide-[#EAD5DE] border-y border-[#EAD5DE]">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const answerId = `faq-answer-${index}`;

                        return (
                            <div key={faq.question}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : index)
                                    }
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                                >
                                    <span className="text-sm font-semibold leading-6 text-[#3F3F44] sm:text-base">
                                        {faq.question}
                                    </span>

                                    <span className="shrink-0 text-[#8E1F4F]">
                                        {isOpen ? (
                                            <Minus size={20} />
                                        ) : (
                                            <Plus size={20} />
                                        )}
                                    </span>
                                </button>

                                <div
                                    id={answerId}
                                    hidden={!isOpen}
                                    className="pb-5 pr-8"
                                >
                                    <p className="text-sm leading-7 text-[#66666B]">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-8 text-sm leading-6 text-[#55555A]">
                    आणखी काही माहिती हवी आहे?
                    <a
                        href="#booking"
                       className="ml-1 cursor-pointer font-bold text-[#8E1F4F] underline underline-offset-4"
                    >
                        आयोजकांशी संपर्क साधा.
                    </a>
                </p>
            </div>
        </section>
    );
}
