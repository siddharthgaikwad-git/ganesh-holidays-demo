
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Patil",
    location: "Pune",
    tour: "Nashik Darshan",
    review:
      "Our Nashik trip was very comfortable. The driver was polite and knew all the important places. We had a wonderful experience.",
  },
  {
    name: "Sneha Kulkarni",
    location: "Mumbai",
    tour: "Trimbakeshwar Darshan",
    review:
      "We had a peaceful darshan and the entire journey was well planned. The cab was clean and the service was excellent.",
  },
  {
    name: "Amit Sharma",
    location: "Navi Mumbai",
    tour: "Nashik + Shirdi",
    review:
      "Very convenient cab service for our family trip. Pickup was smooth and the driver was very helpful throughout the journey.",
  },
];

export default function Testimonials() {
  return (
    <section className="overflow-hidden bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-10 text-center md:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
            Happy Travellers
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl md:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Every journey is special. Discover the experiences
            that make travelling with YatraGo memorable.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3 md:gap-6">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group flex h-full flex-col rounded-2xl border border-[#EAEAF2] bg-[#FAFAFE] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8D0FF] hover:bg-white hover:shadow-xl sm:p-6"
            >
              {/* Quote Icon + Rating */}
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E5] transition-colors duration-300 group-hover:bg-[#FF8500]">
                  <Quote
                    size={22}
                    className="text-[#FF8500] transition-colors duration-300 group-hover:text-white"
                    fill="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Star Rating */}
                <div
                  className="flex items-center gap-1 rounded-full border border-[#F5E7D3] bg-white px-3 py-1.5"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={13}
                      className="text-[#FF8500]"
                      fill="#FF8500"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="mt-5 flex-1 text-sm leading-7 text-gray-600">
                “{testimonial.review}”
              </p>

              {/* Customer Details */}
              <div className="mt-6 flex items-center gap-3 border-t border-[#EAEAF2] pt-4">

                {/* Avatar */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8D0FF] bg-[#EDE9FE] text-sm font-extrabold text-[#5141C8]">
                  {testimonial.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-[#101936]">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {testimonial.location}
                  </p>
                </div>

                {/* Tour Tag */}
                <span className="ml-auto max-w-[45%] rounded-lg bg-[#F0EDFF] px-2.5 py-1.5 text-right text-[10px] font-bold leading-4 text-[#5141C8]">
                  {testimonial.tour}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
