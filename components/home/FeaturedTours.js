import Image from "next/image";
import Link from "next/link";

// Tip: move this array to lib/data/tours.js so /tours and /tours/[slug] can reuse it
const tours = [
    {
        slug: "nashik-darshan",
        name: "Nashik Darshan",
        duration: "8 – 10 Hours",
        type: "Full Day",
        price: "2,499",
        image: "/images/nashik-darshan.webp",
    },
    {
        slug: "trimbakeshwar-darshan",
        name: "Trimbakeshwar Darshan",
        duration: "5 – 6 Hours",
        type: "Half Day",
        price: "1,999",
        image: "/images/trimbakeshwar.webp",
    },
    {
        slug: "nashik-shirdi",
        name: "Nashik + Shirdi",
        duration: "12 – 14 Hours",
        type: "Full Day",
        price: "4,999",
        image: "/images/shirdi.webp",
    },
    {
        slug: "trimbak-anjaneri",
        name: "Trimbak + Anjaneri",
        duration: "7 – 8 Hours",
        type: "Full Day",
        price: "2,999",
        image: "/images/anjaneri.webp",
    },
];

export default function FeaturedTours() {
    return (
        <section
            id="featured-tours"
            className="bg-[#FAFAFE] px-5 py-14 sm:px-8 md:py-20"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl">
                            Featured Tours
                        </h2>

                        <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
                            Discover the best of Nashik with thoughtfully planned tours and
                            memorable experiences.
                        </p>
                    </div>

                    {/* Replaces the "Your journey starts here" filler with a real action */}
                    <Link
                        href="/tours"
                        className="inline-flex items-center gap-1.5 self-start rounded-lg py-1 text-sm font-bold text-[#101936] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] focus-visible:ring-offset-2 sm:self-auto"
                    >
                        View all tours
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {/* Tour Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {tours.map((tour) => (
                        <article
                            key={tour.slug}
                            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAF2] bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1 hover:border-[#101936]/20 hover:shadow-xl"
                        >
                            {/* Tour Image: same ratio on every screen so cards stay even */}
                            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/11]">
                                <Image
                                    src={tour.image}
                                    alt={`${tour.name} tour`}
                                    fill
                                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#101936] shadow-sm">
                                    {tour.type}
                                </span>
                            </div>

                            {/* Card Content */}
                            <div className="flex flex-1 flex-col p-4">
                                <h3 className="text-base font-bold leading-snug text-[#101936]">
                                    {tour.name}
                                </h3>

                                <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 6v6l4 2" />
                                    </svg>
                                    <span>{tour.duration}</span>
                                </div>

                                {/* Price: darker orange so it passes contrast on white.
                    Add "per cab" / "per person" so the price is not ambiguous. */}
                                <div className="mt-5 border-t border-dashed border-gray-200 pt-4">
                                    <p className="text-xs font-medium text-gray-600">
                                        Starting from
                                    </p>

                                    <div className="mt-1 flex items-baseline gap-1">
                                        <span className="text-sm font-semibold text-[#101936]">
                                            ₹
                                        </span>
                                        <span className="text-xl font-extrabold tracking-tight text-[#C25E00]">
                                            {tour.price}
                                        </span>
                                    </div>
                                </div>

                                {/* The after: element stretches this link over the whole card,
                    so the entire card is tappable, not just the button */}
                                <div className="mt-auto pt-4">
                                    <Link
                                        href={`/tours/${tour.slug}`}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#101936]/25 bg-white py-3 text-sm font-bold text-[#101936] transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:border-[#101936] group-hover:bg-[#101936] group-hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] focus-visible:ring-offset-2"
                                    >
                                        View Details
                                        <span
                                            aria-hidden="true"
                                            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                                        >
                                            →
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}