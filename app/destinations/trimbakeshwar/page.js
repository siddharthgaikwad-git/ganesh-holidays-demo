
import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Trimbakeshwar Travel Guide | Temple, Brahmagiri & Nearby Places | YatraGo",
    description:
        "Explore Trimbakeshwar near Nashik. Discover the Jyotirlinga temple, Kushavarta Tirtha, Brahmagiri Hills and nearby attractions with YatraGo.",
    alternates: {
        canonical: "/destinations/trimbakeshwar",
    },
};

const trimbakeshwarSlides = [
    {
        src: "/images/gallery/trimbakeshwar.webp",
        title: "Trimbakeshwar Jyotirlinga",
        tag: "Spiritual Heritage",
        location: "Trimbakeshwar, Nashik",
    },
    {
        src: "/images/gallery/anjaneri.webp",
        title: "Anjaneri Hills & Fort",
        tag: "Nature & Trekking",
        location: "Nashik District",
    },
    {
        src: "/images/gallery/Nashik.webp",
        title: "Discover Nashik",
        tag: "Nearby Experiences",
        location: "Nashik, Maharashtra",
    },
    {
        src: "/images/gallery/saptashrungi.webp",
        title: "Saptashrungi Gad",
        tag: "Nearby Destination",
        location: "Vani, Nashik District",
    },
];

const attractions = [
    {
        name: "Trimbakeshwar Temple",
        category: "Spiritual",
        description:
            "One of the twelve Jyotirlingas dedicated to Lord Shiva. The historic temple is known for its black-stone architecture and religious significance.",
        image: "/images/gallery/trimbakeshwar.webp",
        imageAlt: "Trimbakeshwar Jyotirlinga Temple",
    },
    {
        name: "Kushavarta Tirtha",
        category: "Sacred Heritage",
        description:
            "A sacred kund in Trimbakeshwar town, traditionally associated with the re-emergence of the Godavari River.",
        image: "/images/gallery/kushavarta-kund.webp",
        imageAlt: "kushavarta kund in Trimbakeshwar",
    },
    {
        name: "Brahmagiri Hills",
        category: "Nature & Pilgrimage",
        description:
            "A significant hill range overlooking Trimbakeshwar, associated with the origin of the Godavari River and traditional pilgrimage routes.",
        image: "/images/gallery/brahmgiri.webp",
        imageAlt: "Brahmagiri Hills near Trimbakeshwar",
    },
    {
        name: "Anjaneri Hills",
        category: "Nearby Excursion",
        description:
            "A scenic hill destination in Nashik district, known for its trekking routes and religious associations.",
        image: "/images/gallery/anjaneri.webp",
        imageAlt: "Anjaneri Hills near Nashik",
    },
];

const quickFacts = [
    {
        label: "From Nashik City",
        value: "Approximately 28 km",
    },
    {
        label: "Nearest Railway Station",
        value: "Nashik Road",
    },
    {
        label: "Destination Type",
        value: "Pilgrimage & Nature",
    },
    {
        label: "Suggested Visit",
        value: "1 Day",
    },
];

const experiences = [
    {
        name: "Jyotirlinga Darshan",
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
                    d="M3 21h18M5 21V10l7-7 7 7v11M9 21v-6h6v6"
                />
            </svg>
        ),
    },
    {
        name: "Sacred Kunds",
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
                    d="M3 12c3-3 5 3 9 0s6-3 9 0M3 17c3-3 5 3 9 0s6-3 9 0"
                />
            </svg>
        ),
    },
    {
        name: "Hill Exploration",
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
                    d="M3 20h18L14 6l-4 7-2-3-5 10z"
                />
            </svg>
        ),
    },
];

export default function TrimbakeshwarDestinationPage() {
    return (
        <main className="bg-white text-[#101936]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#F8F8FC]">
                <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">

                    {/* LEFT CONTENT */}
                    <div className="relative z-10">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C25E00]">
                            <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
                            Explore Maharashtra with YatraGo
                        </span>

                        <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-[#101936] sm:text-5xl lg:text-6xl">
                            Discover the Sacred Beauty of{" "}
                            <span className="text-[#FF8500]">
                                Trimbakeshwar
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            Experience the spiritual heritage of one of India&apos;s
                            twelve Jyotirlingas, explore the sacred Kushavarta Tirtha
                            and discover the natural beauty of the Brahmagiri Hills.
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
                                Plan Your Trip
                            </Link>
                        </div>

                        {/* Experience Highlights */}
                        <div className="mt-12 border-t border-gray-200/70 pt-8">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                Top Experiences
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {experiences.map((item) => (
                                    <span
                                        key={item.name}
                                        className="group inline-flex items-center gap-2.5 rounded-full border border-gray-200/80 bg-white px-4 py-2.5 text-xs font-semibold text-[#101936] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8500]/50 hover:shadow-md sm:text-sm"
                                    >
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5141C8]/5 transition-colors duration-300 group-hover:bg-orange-50">
                                            {item.icon}
                                        </span>
                                        {item.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CAROUSEL */}
                    <div className="relative px-2 py-4 sm:px-4">
                        <DestinationHeroCarousel
                            slides={trimbakeshwarSlides}
                            ariaLabel="Trimbakeshwar Highlights"
                        />
                    </div>
                </div>

                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
            </section>

            
{/* QUICK TRAVEL FACTS */}
<section className="relative z-10 border-y border-gray-100 bg-white">
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-0">

            {quickFacts.map((fact, index) => (
                <div
                    key={fact.label}
                    className={`flex items-start gap-3 md:px-7 ${
                        index === 0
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
                            A Sacred Destination at the Foot of Brahmagiri
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Trimbakeshwar is a historic pilgrimage town in Nashik
                            district, Maharashtra. It is home to Shri Trimbakeshwar
                            Temple, one of the twelve Jyotirlingas dedicated to
                            Lord Shiva.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Surrounded by the Brahmagiri, Nilagiri and Kalagiri
                            hills, the destination brings together religious
                            heritage, traditional architecture and natural
                            surroundings.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The town is also associated with the origin of the
                            Godavari River, making it an important destination
                            for pilgrims and visitors.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/trimbakeshwar.webp"
                            alt="Trimbakeshwar Temple in Nashik district"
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
                            Places to Explore in Trimbakeshwar
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Discover the spiritual landmarks and scenic surroundings
                            that make this destination special.
                        </p>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                        {attractions.map((place) => (
                            <article
                                key={place.name}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                            >
                                <div className="relative flex h-52 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#5141C8]/10 to-[#FF8500]/10">
                                    {place.image ? (
                                        <Image
                                            src={place.image}
                                            alt={place.imageAlt}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 25vw"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center gap-3 text-[#5141C8]">
                                            <svg
                                                className="h-12 w-12"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="1.2"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 21h18M5 21V10l7-7 7 7v11"
                                                />
                                            </svg>
                                            <span className="text-xs font-semibold uppercase tracking-widest">
                                                Explore Trimbakeshwar
                                            </span>
                                        </div>
                                    )}

                                    <span className="absolute left-3 top-3 z-10 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                                        {place.category}
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="text-lg font-bold text-[#101936]">
                                        {place.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                        {place.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>


            {/* BEST TIME TO VISIT */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">

                    {/* LEFT CONTENT */}
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C25E00]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF8500]" />
                            Plan Your Visit
                        </span>

                        <h2 className="mt-4 max-w-lg text-3xl font-extrabold tracking-tight text-[#101936] md:text-4xl">
                            When Should You Visit{" "}
                            <span className="text-[#FF8500]">Trimbakeshwar?</span>
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
                            Every season brings a different experience to Trimbakeshwar.
                            Choose a time that suits your travel plans, whether you prefer
                            comfortable temple visits or the refreshing beauty of monsoon hills.
                        </p>

                        <div className="mt-7 flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#C25E00] shadow-sm">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                    <circle cx="12" cy="12" r="9" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                                </svg>
                            </span>
                            <span>Plan ahead for weather and temple visit conditions.</span>
                        </div>
                    </div>

                    {/* RIGHT SEASON CARDS */}
                    <div className="grid gap-5 sm:grid-cols-2">

                        {/* WINTER */}
                        <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#C25E00]">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                    <circle cx="12" cy="12" r="4" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                                </svg>
                            </div>

                            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C25E00]">
                                Recommended Season
                            </p>

                            <h3 className="mt-2 text-xl font-bold text-[#101936]">
                                October – March
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                Generally comfortable weather for temple visits,
                                sightseeing and exploring the surrounding area.
                            </p>

                            <div className="mt-6 h-1 w-12 rounded-full bg-[#FF8500] transition-all duration-300 group-hover:w-20" />
                        </div>

                        {/* MONSOON */}
                        <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5141C8]/10 text-[#5141C8]">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 15.5A4.5 4.5 0 0016 8a6 6 0 00-11 2 4 4 0 001 7.9h13" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l-1 3m7-3l-1 3" />
                                </svg>
                            </div>

                            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5141C8]">
                                Monsoon Experience
                            </p>

                            <h3 className="mt-2 text-xl font-bold text-[#101936]">
                                June – September
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                Enjoy lush green landscapes and refreshing mountain
                                scenery. Heavy rainfall may affect trekking and outdoor access.
                            </p>

                            <div className="mt-6 h-1 w-12 rounded-full bg-[#5141C8] transition-all duration-300 group-hover:w-20" />
                        </div>

                    </div>
                </div>
            </section>

            {/* SUGGESTED ITINERARY */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto max-w-5xl px-5 md:px-8">
                    <div className="mb-12 text-center">
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Suggested Plan
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-[#101936] md:text-4xl">
                            A Day Around Trimbakeshwar
                        </h2>

                        <p className="mt-4 text-gray-600">
                            A flexible sightseeing idea. Actual timings depend on
                            temple queues, local conditions and your travel plans.
                        </p>
                    </div>

                    <div className="relative space-y-6 border-l-2 border-[#FF8500]/30 pl-7">
                        {[
                            {
                                title: "Temple Visit",
                                description:
                                    "Begin with darshan at Shri Trimbakeshwar Temple.",
                            },
                            {
                                title: "Kushavarta Tirtha",
                                description:
                                    "Visit the sacred kund located in Trimbakeshwar town.",
                            },
                            {
                                title: "Explore the Surroundings",
                                description:
                                    "Discover the Brahmagiri area, subject to weather and local access conditions.",
                            },
                            {
                                title: "Nearby Excursion",
                                description:
                                    "If time permits, plan a separate visit towards Anjaneri Hills.",
                            },
                        ].map((item, index) => (
                            <div key={item.title} className="relative">
                                <span className="absolute -left-[37px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F8F8FC] bg-[#FF8500]" />

                                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#C25E00]">
                                        Stop {index + 1}
                                    </span>

                                    <h3 className="mt-1 text-lg font-bold text-[#101936]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#101936] px-5 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="font-semibold uppercase tracking-widest text-[#FF8500]">
                        Your Journey Starts Here
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Ready to Explore Trimbakeshwar?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Discover this spiritual destination and plan your
                        Trimbakeshwar visit with YatraGo.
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
                            Contact YatraGo
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
