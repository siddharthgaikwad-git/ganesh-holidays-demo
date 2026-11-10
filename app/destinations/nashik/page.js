import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Explore Nashik | Places to Visit, Sightseeing & Travel Guide | YatraGo",
    description:
        "Explore Nashik with YatraGo. Discover sacred Jyotirlingas, ancient caves, scenic vineyards, and customized tour packages across Maharashtra.",
    alternates: {
        canonical: "/destinations/nashik",
    },
};

const nashikSlides = [
    {
        src: "/images/gallery/Nashik.webp",
        title: "The Wine & Spiritual Capital",
        tag: "City Overview",
        location: "Nashik, Maharashtra",
    },
    {
        src: "/images/gallery/trimbakeshwar.webp",
        title: "Trimbakeshwar Jyotirlinga",
        tag: "Spiritual",
        location: "Trimbak, Nashik",
    },
    {
        src: "/images/gallery/anjaneri.webp",
        title: "Anjaneri Hills & Fort",
        tag: "Trekking & Nature",
        location: "Anjaneri Range",
    },
    {
        src: "/images/gallery/panchvati.webp",
        title: "Historic Panchavati Ghats",
        tag: "Heritage",
        location: "Godavari Riverbanks",
    },
    {
        src: "/images/gallery/sula-vineyards-nashik.webp",
        title: "Sula Vineyards",
        tag: "Agritourism",
        location: "Gangapur Dam",
    },
];

const attractions = [
    {
        name: "Trimbakeshwar Temple",
        category: "Spiritual",
        duration: "2-3 Hours",
        description:
            "One of the twelve sacred Jyotirlingas of Lord Shiva, nestled at the foothills of the Brahmagiri mountain range.",
        image: "/images/gallery/trimbakeshwar.webp",
    },
    {
        name: "Panchavati Ghats",
        category: "Heritage",
        duration: "1-2 Hours",
        description:
            "A revered spiritual sanctuary along the Godavari River steeped in rich epics of the Ramayana.",
        image: "/images/gallery/panchvati.webp",
    },
    {
        name: "Pandavleni Caves",
        category: "History & Trek",
        duration: "2 Hours",
        description:
            "A complex of 24 rock-cut Hinayana Buddhist caves dating back from the 1st century BCE.",
        image: "/images/gallery/pandav-leni.webp",
    },
    {
        name: "Sula Vineyards",
        category: "Agritourism",
        duration: "Half Day",
        description:
            "India's premier wine-tasting estate featuring vineyard tours, scenic tasting rooms, and lakeside views.",
        image: "/images/gallery/sula-vineyards-nashik.webp",
    },
];

const highlights = [
    "Home to Trimbakeshwar, one of the 12 sacred Jyotirlingas",
    "Scenic Sahyadri hill treks, Anjaneri Fort, and seasonal waterfalls",
    "India's wine capital with world-class vineyard resorts and tours",
    "Centuries of rich heritage, Buddhist caves, and sacred river ghats",
];

const quickFacts = [
    { label: "Best Time to Visit", value: "October to March" },
    { label: "Ideal Trip Duration", value: "2 to 3 Days" },
    { label: "Nearest Railhead", value: "Nashik Road Railway Station" },
    { label: "Airport", value: "Nashik Airport, Ozar" },
];

export default function NashikDestinationPage() {
    return (
        <main className="bg-white text-[#101936]">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#F8F8FC]">
                <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
                    {/* Hero Left Content */}
                    <div className="relative z-10">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C25E00]">
                            <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
                            Explore Maharashtra with YatraGo
                        </span>

                        <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-[#101936] sm:text-5xl lg:text-6xl">
                            Discover the Spirit & Scenery of{" "}
                            <span className="text-[#FF8500]">Nashik</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            From holy Jyotirlingas and ancient rock-cut caves to sun-drenched vineyards
                            and misty Sahyadri peaks, immerse yourself in one of India&apos;s most versatile travel escapes.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/tours"
                                className="rounded-full bg-[#FF8500] px-7 py-4 font-semibold text-white shadow-lg shadow-orange-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E06B00]"
                            >
                                Explore Tours
                            </Link>

                            <Link
                                href="/contact"
                                className="rounded-full border border-gray-300 bg-white px-7 py-4 font-semibold text-[#101936] shadow-sm transition-all duration-200 hover:border-[#101936] hover:bg-gray-50"
                            >
                                Plan Custom Trip
                            </Link>
                        </div>

                        {/* Travel Experience Highlights */}
                        <div className="mt-12 border-t border-gray-200/70 pt-8">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                Top Experiences
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {[
                                    {
                                        name: "Spiritual Places",
                                        icon: (
                                            <svg
                                                className="h-4 w-4 text-[#5141C8]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 21h18M5 21V10l7-7 7 7v11M9 21v-6h6v6M9 10h.01M15 10h.01"
                                                />
                                            </svg>
                                        ),
                                    },
                                    {
                                        name: "Nature & Trekking",
                                        icon: (
                                            <svg
                                                className="h-4 w-4 text-[#5141C8]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 20h18L14 6l-4 7-2-3-5 10z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M14 6l2-3 5 12"
                                                />
                                            </svg>
                                        ),
                                    },
                                    {
                                        name: "Wine Tourism",
                                        icon: (
                                            <svg
                                                className="h-4 w-4 text-[#C25E00]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M8 3h8l-1 7a5 5 0 01-10 0l-1-7h4zm4 12v6m-4 0h8"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M7 7h10"
                                                />
                                            </svg>
                                        ),
                                    },
                                ].map((item) => (
                                    <span
                                        key={item.name}
                                        className="group inline-flex items-center gap-2.5 rounded-2xl border border-gray-200/80 bg-white px-4 py-2.5 text-xs font-semibold text-[#101936] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8500]/50 hover:shadow-md sm:text-sm"
                                    >
                                        <span className="flex h-7 w-7 items-center justify-center rounded-2xl bg-[#5141C8]/5 transition-colors duration-300 group-hover:bg-orange-50">
                                            {item.icon}
                                        </span>

                                        {item.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Hero Right Carousel */}
                    <div className="relative px-2 py-4 sm:px-4">
                        <DestinationHeroCarousel
                            slides={nashikSlides}
                            ariaLabel="Nashik Highlights"
                        />
                    </div>
                </div>

                {/* Decorative backdrop blur */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
            </section>


            {/* QUICK TRAVEL FACTS */}
            <section className="relative z-10 border-y border-gray-100 bg-white">
                <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">

                    <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-0">

                        {quickFacts.map((fact, index) => (
                            <div
                                key={fact.label}
                                className={`flex items-start gap-3 md:px-7 ${index === 0
                                        ? "md:pl-0"
                                        : "md:border-l md:border-gray-100"
                                    }`}
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4E9] text-[#C25E00]">
                                    {index === 0 && (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                            <circle cx="12" cy="12" r="4" />
                                            <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                                        </svg>
                                    )}

                                    {index === 1 && (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.5 7-12a7 7 0 10-14 0c0 6.5 7 12 7 12z" />
                                            <circle cx="12" cy="9" r="2.5" />
                                        </svg>
                                    )}

                                    {index === 2 && (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6" />
                                        </svg>
                                    )}

                                    {index === 3 && (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                            <circle cx="12" cy="12" r="9" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                                        </svg>
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                                        {fact.label}
                                    </p>

                                    <p className="mt-1.5 text-sm font-bold leading-snug text-[#101936] sm:text-base">
                                        {fact.value}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* INTRODUCTION */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="mb-3 inline-block font-semibold uppercase tracking-widest text-[#C25E00]">
                            About the Destination
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            Where Ancient Mythology Meets Modern Countryside
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Nestled along the banks of the sacred Godavari River in Northern Maharashtra,
                            Nashik carries thousands of years of pilgrimage history alongside its reputation as
                            the Wine Capital of India.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Whether you are seeking spiritual peace at Panchavati and Trimbakeshwar, hiking the
                            verdant ridges of the Western Ghats, or touring artisanal cellars, Nashik offers a balanced,
                            rejuvenating holiday for families and solo travelers alike.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/Nashik.webp"
                            alt="Panoramic view of Nashik city and hills"
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </div>
            </section>

            {/* POPULAR ATTRACTIONS */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto max-w-7xl px-5 md:px-8">
                    <div className="mb-12 text-center">
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Explore & Discover
                        </span>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            Popular Places to Visit in Nashik
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Top curated spots you shouldn&apos;t miss when planning your itinerary.
                        </p>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                        {attractions.map((place) => (
                            <article
                                key={place.name}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                            >
                                <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                                    <span className="absolute left-3 top-3 z-10 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                                        {place.category}
                                    </span>
                                    <span className="absolute bottom-3 right-3 z-10 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-medium text-gray-700 backdrop-blur-sm">
                                        {place.duration}
                                    </span>
                                    <Image
                                        src={place.image}
                                        alt={place.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 25vw"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="text-lg font-bold text-[#101936]">{place.name}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                        {place.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* HIGHLIGHTS */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Why Visit Nashik?
                        </span>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            An Ideal Destination for Every Kind of Traveler
                        </h2>
                        <p className="mt-5 leading-relaxed text-gray-600">
                            Nashik combines cultural depth with serene weekend escapes, easily accessible
                            from Mumbai and Pune via high-speed expressways and scenic rail routes.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {highlights.map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-orange-200"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-[#C25E00]">
                                    ✓
                                </span>
                                <p className="font-medium text-gray-800">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="bg-[#101936] px-5 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="font-semibold uppercase tracking-widest text-[#FF8500]">
                        Your Journey Starts Here
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Ready to Plan Your Nashik Getaway?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Book tailor-made packages, private cab tours, and stay recommendations curated by
                        travel experts at YatraGo.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/tours"
                            className="rounded-full bg-[#FF8500] px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-[#E06B00]"
                        >
                            Explore Available Tours
                        </Link>
                        <Link
                            href="/contact"
                            className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                        >
                            Talk to a Travel Planner
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}