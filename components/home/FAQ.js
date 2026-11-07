
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Where can I get picked up for my tour?",
    answer:
      "We provide pickup services from Nashik, Trimbakeshwar, Shirdi and nearby locations. Share your pickup point with us on WhatsApp to confirm availability.",
  },
  {
    question: "How can I book a tour?",
    answer:
      "Choose your preferred tour package and send us an enquiry on WhatsApp. Our team will share the details, pricing and availability.",
  },
  {
    question: "What payment options are available?",
    answer:
      "Payment options and booking advance details will be shared during your enquiry. Please confirm the payment terms before booking.",
  },
  {
    question: "Can I customize my tour itinerary?",
    answer:
      "Yes! You can enquire about customized tours based on your destinations, travel dates, pickup location and group size.",
  },
  {
    question: "What are the tour timings?",
    answer:
      "Tour timings depend on your selected package and pickup location. We will confirm the schedule when your booking is discussed.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation and refund terms depend on the booking conditions. Please confirm the applicable policy with our team before making a booking.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#FAFAFE] px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Section Header */}
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-flex items-center rounded-full bg-[#FFF3E8] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF8500]">
            Got Questions?
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101936] md:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#FF8500]" />

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
            Everything you need to know before planning your trip with YatraGo.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-[#5141C8]/25 shadow-[0_8px_30px_rgba(81,65,200,0.07)]"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                >
                  <span
                    className={`text-sm font-bold leading-6 transition-colors md:text-base ${
                      isOpen ? "text-[#5141C8]" : "text-[#101936]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#5141C8] text-white"
                        : "bg-[#FFF3E8] text-[#FF8500]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  id={answerId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mx-5 border-t border-gray-100 px-0 pb-5 pt-4 md:mx-6">
                      <p className="text-sm leading-7 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Still have questions?{" "}
          <a
            href="#contact"
            className="font-bold text-[#5141C8] transition hover:text-[#FF8500]"
          >
            Get in touch with us
          </a>
        </p>
      </div>
    </section>
  );
}
