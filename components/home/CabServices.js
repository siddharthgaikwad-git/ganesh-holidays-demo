
import Image from "next/image";

const cabServices = [
  {
    name: "Sedan",
    seats: "4 Seater",
    description: "City rides & family trips",
    image: "/images/sedan.webp",
    popular: false,
  },
  {
    name: "SUV",
    seats: "6 – 7 Seater",
    description: "Family & long-distance tours",
    image: "/images/suv.webp",
    popular: true,
  },
  {
    name: "Tempo Traveller",
    seats: "12 – 17 Seater",
    description: "Group tours & Spiritual",
    image: "/images/tempo-traveller.webp",
    popular: false,
  },
];

const whatsappNumber = "919876543210";

export default function CabServices() {
  return (
    <section className="bg-[#FAFAFE] px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
              Travel Your Way
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl">
              Our Cab Services
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              The right ride for every journey. Choose your vehicle
              and travel comfortably with YatraGo.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#5141C8]">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Comfortable journeys, every time
          </div>
        </div>

        {/* Cab Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cabServices.map((cab) => (
            <article
              key={cab.name}
              className="group relative overflow-hidden rounded-2xl border border-[#EAEAF2] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D8D0FF] hover:shadow-xl"
            >
              {/* Vehicle Image */}
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-b from-[#F6F4FF] to-white px-6 sm:h-52">
                <Image
                  src={cab.image}
                  alt={cab.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                />

                {/* Vehicle Category */}
                <span className="absolute bottom-3 left-4 z-10 rounded-full border border-[#EAEAF2] bg-white/90 px-3 py-1 text-[11px] font-bold text-[#5141C8] backdrop-blur-sm">
                  {cab.name}
                </span>

                {/* Popular Badge */}
                {cab.popular && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-[#FF8500] px-3 py-1 text-[10px] font-bold text-white shadow-sm">
                    Popular Choice
                  </span>
                )}
              </div>

              {/* Card Content */}
              <div className="p-5">

                {/* Vehicle Name */}
                <h3 className="text-lg font-bold text-[#101936] transition-colors group-hover:text-[#5141C8]">
                  {cab.name}
                </h3>

                {/* Seats */}
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-gray-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#5141C8]"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="7" r="3" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>

                  {cab.seats}
                </div>

                {/* Description */}
                <p className="mt-2 text-sm text-gray-500">
                  {cab.description}
                </p>

                {/* WhatsApp Enquiry */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Hello YatraGo, I want to enquire about a ${cab.name} (${cab.seats}). Please share pricing and availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${cab.name} on WhatsApp`}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5141C8] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#4032AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 2a10 10 0 0 0-8.65 15.01L2 22l5.14-1.35A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.08-1.12l-.29-.17-3.05.8.81-2.97-.19-.3A8 8 0 1 1 12 20Zm4.39-5.99c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.24 1.02.39 1.37.5.57.18 1.09.15 1.5.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                  </svg>

                  Enquire on WhatsApp
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
