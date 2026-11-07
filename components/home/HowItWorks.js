
import {
  MapPin,
  MessageCircle,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose Your Tour",
    description:
      "Explore our tour packages and select the perfect trip for your journey.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Send Enquiry",
    description:
      "Share your travel date, pickup location and passenger details on WhatsApp.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Confirm Booking",
    description:
      "Check availability, confirm your trip details and get ready to travel.",
    icon: CalendarCheck,
  },
];

export default function HowItWorks() {
  return (
    <section className="overflow-hidden bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center md:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
            Simple & Hassle-Free
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl md:text-4xl">
            How It Works
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Your next journey is just a few simple steps away.
            Booking your Nashik trip has never been easier.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

          {/* Desktop Connecting Line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-[44px] hidden border-t-2 border-dashed border-[#DCD5FF] md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Icon Container */}
                <div className="relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-3xl border border-[#E8E3FF] bg-[#F5F2FF] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#CFC4FF] group-hover:bg-[#EDE8FF] group-hover:shadow-lg">

                  <Icon
                    className="h-9 w-9 text-[#5141C8] transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  {/* Step Number */}
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#FF8500] text-[10px] font-extrabold text-white shadow-sm">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-bold text-[#101936] transition-colors group-hover:text-[#5141C8]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
                  {step.description}
                </p>

                {/* Mobile Step Connector */}
                {step.number !== "03" && (
                  <div className="absolute -bottom-7 flex items-center justify-center md:hidden">
                    <ArrowRight
                      className="h-4 w-4 rotate-90 text-[#C4B9FF]"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#EAE6FF] bg-[#F8F6FF] px-5 py-6 text-center sm:flex-row sm:gap-4 sm:py-5">
          <p className="text-xl font-medium text-[#101936]">
            Ready to plan your next journey?
          </p>

          <a
            href="#featured-tours"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5141C8] px-5 py-2.5 text-base font-bold text-white transition-all duration-300 hover:bg-[#4032AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2"
          >
            Explore Tours

            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
