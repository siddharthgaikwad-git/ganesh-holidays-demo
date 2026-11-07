
import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Saptashrungi Devi Temple Travel Guide | Places to Visit | YatraGo",
    description:
        "Explore Saptashrungi Gad near Vani, Nashik. Discover Saptashrungi Devi Temple, Markandeya Hill, sacred kunds and nearby attractions.",
    alternates: {
        canonical: "/destinations/saptashrungi",
    },
};

const saptashrungiSlides = [
    {
        src: "/images/gallery/saptashrungi.webp",
        title: "Seek Blessings at Saptashrungi Devi Temple",
        tag: "Spiritual Heritage",
        location: "Saptashrungi Gad, Vani",
    },
    {
        src: "/images/gallery/Nashik.webp",
        title: "Discover the Beautiful Nashik Region",
        tag: "Explore Maharashtra",
        location: "Nashik, Maharashtra",
    },
    {
        src: "/images/gallery/brahmgiri.webp",
        title: "Experience the Scenic Sahyadri Hills",
        tag: "Mountain Landscapes",
        location: "Nashik District",
    },
    {
        src: "/images/gallery/trimbakeshwar.webp",
        title: "Explore Nearby Spiritual Destinations",
        tag: "Nearby Destination",
        location: "Trimbakeshwar, Nashik",
    },
];

const attractions = [
    {
        name: "Saptashrungi Devi Temple",
        category: "Spiritual",
        duration: "1–2 Hours",
        description:
            "Visit the sacred hilltop shrine of Goddess Saptashrungi, surrounded by seven mountain peaks. The temple is revered as one of Maharashtra's three-and-a-half Shakti Peethas.",
        image: "/images/gallery/saptashrungi.webp",
        imageAlt: "Saptashrungi Devi Temple at Saptashrungi Gad",
    },
    {
        name: "Saptashrungi Gad",
        category: "Nature & Heritage",
        duration: "2–3 Hours",
        description:
            "Experience the beautiful mountain setting of Saptashrungi Gad. The hill offers scenic surroundings and a memorable journey through the Sahyadri landscape.",
        image: "/images/gallery/saptashrungi-temple.webp",
        imageAlt: "Saptashrungi Gad surrounded by mountain peaks",
    },
    {
        name: "Markandeya Hill",
        category: "Nature & Spiritual",
        duration: "Separate Visit",
        description:
            "Located across the deep valley from Saptashrungi, Markandeya Hill is associated with Sage Markandeya and offers a beautiful view of the surrounding mountain region.",
        image: "/images/gallery/markandeya.webp",
        imageAlt: "Mountain landscape in the Nashik region",
    },
    {
        name: "Sacred Kunds",
        category: "Heritage",
        duration: "Explore Locally",
        description:
            "Discover the traditional water kunds associated with the Saptashrungi hill region, including Kalikund, Suryakund and Dattatraya Kund.",
        image: "/images/gallery/sacred-kunds.webp",
        imageAlt: "Saptashrungi hill region",
    },
];

const quickFacts = [
    { label: "Best Time to Visit", value: "October to March" },
    { label: "Distance from Nashik", value: "Approximately 60–65 km" },
    { label: "Altitude", value: "4,659 ft (1,420 m)" },
    { label: "Ideal Trip Duration", value: "1 Full Day" },
];

const experiences = [
    {
        name: "Temple Darshan",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6" />
            </svg>
        ),
    },
    {
        name: "Mountain Views",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-10 4 5 3-4 5 9H3zM9 10l2-4 3 5" />
            </svg>
        ),
    },
    {
        name: "Cultural Heritage",
        icon: (
            <svg className="h-4 w-4 text-[#C25E00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
            </svg>
        ),
    },
];

const highlights = [
    "One of Maharashtra's three-and-a-half Shakti Peethas",
    "A sacred temple surrounded by seven mountain peaks",
    "Traditional approach with more than 500 steps",
    "Funicular trolley facility for visitors",
    "Beautiful Sahyadri landscapes and nearby heritage sites",
];

export default function SaptashrungiPage() {
    return (
        <main className="bg-white text-[#101936]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#F8F8FC]">
                <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">

                    <div className="relative z-10">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C25E00]">
                            <span className="h-2 w-2 rounded-full bg-[#FF8500]" />
                            Explore Maharashtra with YatraGo
                        </span>

                        <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-[#101936] sm:text-5xl lg:text-6xl">
                            Discover the Divine Beauty of{" "}
                            <span className="text-[#FF8500]">Saptashrungi</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            Experience a spiritual journey at Saptashrungi Gad,
                            home to the revered Saptashrungi Devi Temple.
                            Surrounded by seven mountain peaks in the Sahyadri
                            range, this sacred destination near Nashik offers
                            devotion, heritage and beautiful natural scenery.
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

                        <div className="mt-12 border-t border-gray-200/70 pt-8">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                Top Experiences
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {experiences.map((item) => (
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

                    <div className="relative px-2 py-4 sm:px-4">
                        <DestinationHeroCarousel
                            slides={saptashrungiSlides}
                            ariaLabel="Saptashrungi Highlights"
                        />
                    </div>
                </div>

                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
            </section>

            {/* QUICK TRAVEL FACTS */}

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
                            A Sacred Abode Amidst Seven Mountain Peaks
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Saptashrungi Gad is a renowned pilgrimage
                            destination located near Vani in Kalwan taluka
                            of Nashik district, Maharashtra. The name
                            Saptashrungi refers to the seven surrounding
                            mountain peaks that form the beautiful landscape
                            around the temple.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The hilltop shrine is dedicated to Goddess
                            Saptashrungi Nivasini and is revered as one of
                            Maharashtra&apos;s three-and-a-half Shakti Peethas.
                            The goddess&apos;s eighteen-armed idol is carved
                            into the natural rock face of the hill.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Visitors can reach the temple by climbing the
                            traditional stone steps or using the funicular
                            trolley facility. The destination also offers
                            beautiful views of the Sahyadri landscape and
                            opportunities to explore nearby places of
                            spiritual and natural significance.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/saptashrungi.webp"
                            alt="Saptashrungi Gad surrounded by seven mountain peaks"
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
                            Popular Places to Explore in Saptashrungi
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Discover the sacred temple, scenic mountain
                            surroundings and heritage sites that make
                            Saptashrungi a special destination.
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
                                        alt={place.imageAlt}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 25vw"
                                    />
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

            {/* TEMPLE EXPERIENCE */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Temple Visit Experience
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            Your Journey to Saptashrungi Gad
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Reaching the Saptashrungi Devi Temple is part
                            of the pilgrimage experience. Traditionally,
                            visitors climb more than 500 steps to reach
                            the hilltop shrine. A funicular trolley
                            facility is also available as an alternative
                            for visitors who prefer not to climb.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The temple is situated at approximately
                            4,659 feet above sea level. The surrounding
                            mountain scenery makes the journey memorable
                            for pilgrims and nature lovers alike.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#101936] p-8 text-white shadow-xl sm:p-10">
                        <h3 className="text-2xl font-bold">
                            Helpful Travel Tips
                        </h3>

                        <ul className="mt-7 space-y-5 text-sm leading-6 text-gray-300">
                            {[
                                "Start early to allow enough time for travel and darshan.",
                                "Wear comfortable footwear suitable for walking and steps.",
                                "Carry drinking water and essential personal items.",
                                "Check the funicular trolley availability before your visit.",
                                "Expect larger crowds during Navratri and major festivals.",
                            ].map((tip) => (
                                <li key={tip} className="flex gap-3">
                                    <span className="font-bold text-[#FF8500]">✓</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 h-1 w-16 rounded-full bg-[#FF8500]" />
                        <p className="mt-4 text-xs leading-6 text-gray-400">
                            Steps, trolley operations and visitor access
                            may be affected by weather, maintenance and
                            temple arrangements. Check local updates
                            before travelling.
                        </p>
                    </div>
                </div>
            </section>

            {/* SUGGESTED ITINERARY */}
            <section className="bg-[#F8F8FC] px-5 py-20 md:px-8">
                <div className="mx-auto max-w-4xl">

                    <div className="mb-12 text-center">
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Suggested Plan
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            A Day Around Saptashrungi Gad
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
                            A flexible one-day pilgrimage and sightseeing
                            idea from Nashik. Actual timings depend on
                            traffic, temple queues, weather and your
                            travel plans.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {[
                            {
                                stop: "Stop 1",
                                title: "Travel to Saptashrungi Gad",
                                description:
                                    "Begin your journey from Nashik and travel towards Vani and Saptashrungi Gad. Enjoy the scenic road journey through the Nashik region.",
                            },
                            {
                                stop: "Stop 2",
                                title: "Visit Saptashrungi Devi Temple",
                                description:
                                    "Reach the hilltop shrine and seek blessings of Goddess Saptashrungi. Choose the traditional steps or check the availability of the funicular trolley.",
                            },
                            {
                                stop: "Stop 3",
                                title: "Explore the Gad Surroundings",
                                description:
                                    "Spend some time exploring the temple surroundings, enjoying the mountain views and discovering the sacred sites around the hill.",
                            },
                            {
                                stop: "Stop 4",
                                title: "Visit Nearby Vani Region",
                                description:
                                    "Explore the surrounding region before beginning your return journey. If time and local conditions permit, consider nearby sightseeing.",
                            },
                        ].map((item, index) => (
                            <div
                                key={item.stop}
                                className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5141C8]/10 font-extrabold text-[#5141C8]">
                                    {index + 1}
                                </div>

                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF8500]">
                                        {item.stop}
                                    </p>

                                    <h3 className="mt-1 text-lg font-bold text-[#101936]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-gray-600">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-5 text-xs leading-6 text-gray-500">
                        This is a suggested itinerary, not a fixed schedule.
                        Darshan queues, trolley operations and access to
                        nearby places may vary. Follow temple instructions
                        and local guidance during your visit.
                    </p>
                </div>
            </section>

            {/* HIGHLIGHTS */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Why Visit Saptashrungi?
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            A Beautiful Blend of Faith, Nature & Heritage
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Saptashrungi is more than a pilgrimage
                            destination. Its sacred traditions, hilltop
                            setting and beautiful Sahyadri surroundings
                            make it a memorable place to explore near Nashik.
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
                                <p className="font-medium text-gray-800">
                                    {item}
                                </p>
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
                        Ready to Explore Saptashrungi?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Plan your Saptashrungi visit with YatraGo.
                        Experience the spiritual atmosphere, beautiful
                        mountain landscapes and cultural heritage of
                        this special destination near Nashik.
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
                            Plan Your Trip
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
