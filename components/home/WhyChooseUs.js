
import {
  CarFront,
  CircleDollarSign,
  Sparkles,
  Headset,
} from "lucide-react";

const benefits = [
  {
    title: "Local & Experienced Drivers",
    description: "Know the roads, know the journey",
    icon: CarFront,
  },
  {
    title: "Transparent Pricing",
    description: "No hidden charges",
    icon: CircleDollarSign,
  },
  {
    title: "Clean & Comfortable Vehicles",
    description: "Comfort in every ride",
    icon: Sparkles,
  },
  {
    title: "24 x 7 Customer Support",
    description: "We're here when you need us",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-r from-[#FFF7F3] to-[#FFF9F8] px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8 text-center md:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
            The YatraGo Difference
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
            Making every journey comfortable, convenient
            and worry-free.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group flex flex-col items-center rounded-2xl border border-[#F4E8E3] bg-white/70 px-3 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FFD5B8] hover:bg-white hover:shadow-md sm:px-5 sm:py-7"
              >
                {/* Icon */}
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E5] transition-all duration-300 group-hover:bg-[#FF8500]">
                  <Icon
                    className="h-7 w-7 text-[#FF8500] transition-colors duration-300 group-hover:text-white"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                {/* Benefit Title */}
                <h3 className="text-sm font-bold leading-5 text-[#101936] sm:text-base">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
