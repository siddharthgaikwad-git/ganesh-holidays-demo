
import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Anjaneri Hills Travel Guide | Trekking & Places to Visit | YatraGo",
    description:
        "Explore Anjaneri Hills near Nashik. Discover Anjaneri Fort, Anjani Mata Temple, ancient caves, trekking routes and scenic landscapes.",
    alternates: {
        canonical: "/destinations/anjaneri",
    },
};

const anjaneriSlides = [
    {
        src: "/images/gallery/anjaneri.webp",
        title: "Explore the Beautiful Anjaneri Hills",
        tag: "Nature & Trekking",
        location: "Anjaneri, Nashik",
    },
    {
        src: "/images/gallery/brahmgiri.webp",
        title: "Discover the Sahyadri Landscape",
        tag: "Mountain Views",
        location: "Nashik District",
    },
    {
        src: "/images/gallery/trimbakeshwar.webp",
        title: "Explore the Spiritual Region",
        tag: "Nearby Destination",
        location: "Trimbakeshwar, Nashik",
    },
    {
        src: "/images/gallery/Nashik.webp",
        title: "Discover Nashik",
        tag: "Regional Experiences",
        location: "Nashik, Maharashtra",
    },
];

const attractions = [
    {
        name: "Anjaneri Fort & Trek",
        category: "Trekking",
        duration: "5–6 Hours",
        description:
            "Explore the scenic hill fort, its rocky trails and panoramic views of the surrounding Sahyadri landscape. The trek begins near Anjaneri village.",
        image: "/images/gallery/anjaneri-trail.webp",
        imageAlt: "Anjaneri Hills and trekking landscape",
    },
    {
        name: "Anjani Mata Temple",
        category: "Spiritual",
        duration: "Part of the Trek",
        description:
            "Visit the temple associated with Anjani Mata, the mother of Lord Hanuman. The hill is traditionally revered as the birthplace of Hanuman.",
        image: "/images/gallery/anjani-mata-temple.webp",
        imageAlt: "Anjaneri hill landscape near Anjani Mata Temple",
    },
    {
        name: "Ancient Jain Caves",
        category: "History & Heritage",
        duration: "Explore Along the Route",
        description:
            "Discover the ancient Jain cave heritage of the Anjaneri region, which adds a historical dimension to the hill's natural and spiritual significance.",
        image: "/images/gallery/pandav-leni.webp",
        imageAlt: "Anjaneri hill region associated with ancient caves",
    },
    {
        name: "Brahmagiri Hills",
        category: "Nature & Nearby",
        duration: "Separate Excursion",
        description:
            "Explore the nearby Brahmagiri hill range, known for its natural scenery and association with the origin of the Godavari River.",
        image: "/images/gallery/brahmgiri.webp",
        imageAlt: "Brahmagiri Hills near Trimbakeshwar",
    },
];

const quickFacts = [
    { label: "Best Time to Visit", value: "October to March" },
    { label: "Trek Duration", value: "Around 5–6 Hours" },
    { label: "Distance from Nashik", value: "Approximately 20 km" },
    { label: "Altitude", value: "4,264 ft (1,300 m)" },
];

const experiences = [
    {
        name: "Hill Trekking",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-10 4 5 3-4 5 9H3zM9 10l2-4 3 5" />
            </svg>
        ),
    },
    {
        name: "Spiritual Heritage",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6" />
            </svg>
        ),
    },
    {
        name: "Nature & Photography",
        icon: (
            <svg className="h-4 w-4 text-[#C25E00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h3l2-3h6l2 3h3a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V9a2 2 0 012-2z" />
                <circle cx="12" cy="13" r="3" />
            </svg>
        ),
    },
];

const highlights = [
    "Traditionally believed to be the birthplace of Lord Hanuman",
    "A scenic trekking destination in the Sahyadri range",
    "Home to Anjani Mata Temple and ancient Jain cave heritage",
    "Panoramic views of surrounding hills and valleys",
];

export default function AnjaneriPage() {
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
                            Discover the Beauty of{" "}
                            <span className="text-[#FF8500]">Anjaneri Hills</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            Experience scenic mountain trails, ancient caves
                            and spiritual heritage at Anjaneri. Known for its
                            association with Lord Hanuman, this hill destination
                            offers a memorable trekking experience near Nashik.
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
                            slides={anjaneriSlides}
                            ariaLabel="Anjaneri Hills Highlights"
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
                            Where Nature Meets Spiritual Heritage
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Anjaneri is a hill destination in Nashik district,
                            located along the Nashik–Trimbakeshwar route.
                            It is traditionally believed to be the birthplace
                            of Lord Hanuman and is named after his mother,
                            Anjani.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The hills are known for their trekking trails,
                            temples, caves and scenic landscapes. The climb
                            takes visitors through rocky paths and elevated
                            plateaus with views of the surrounding Sahyadri
                            region.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Anjaneri also has historical significance through
                            its ancient Jain caves and religious heritage,
                            making it an interesting destination for trekkers,
                            nature lovers and history enthusiasts.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/anjaneri.webp"
                            alt="Anjaneri Hills trekking landscape near Nashik"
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
                            Popular Places to Explore in Anjaneri
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Discover the trekking trails, spiritual landmarks
                            and natural beauty that make Anjaneri special.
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

            {/* TREKKING INFORMATION */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Trekking Experience
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            Get Ready for the Anjaneri Trek
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            The Anjaneri trek is a rewarding hill walk for
                            visitors interested in nature, history and
                            spirituality. The route includes rocky sections,
                            steps and uneven terrain, so comfortable footwear
                            and a reasonable level of fitness are important.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The monsoon brings lush greenery to the hills,
                            but wet and slippery trails require extra care.
                            Always check local weather and trekking conditions
                            before starting your climb.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#101936] p-8 text-white shadow-xl sm:p-10">
                        <h3 className="text-2xl font-bold">
                            Trek Preparation Tips
                        </h3>

                        <ul className="mt-7 space-y-5 text-sm leading-6 text-gray-300">
                            {[
                                "Wear comfortable trekking shoes with good grip.",
                                "Carry enough drinking water and light snacks.",
                                "Start early and allow sufficient time for the return journey.",
                                "Avoid risky shortcuts and stay on established paths.",
                                "Check rainfall, trail conditions and local guidance before visiting.",
                            ].map((tip) => (
                                <li key={tip} className="flex gap-3">
                                    <span className="font-bold text-[#FF8500]">✓</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 h-1 w-16 rounded-full bg-[#FF8500]" />
                        <p className="mt-4 text-xs leading-6 text-gray-400">
                            Trek duration and difficulty may vary according
                            to weather, route conditions and individual fitness.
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
                A Day Around Anjaneri Hills
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
                A flexible sightseeing and trekking idea.
                Actual timings depend on weather, trail conditions,
                local access and your travel plans.
            </p>
        </div>

        <div className="space-y-5">

            {[
                {
                    stop: "Stop 1",
                    title: "Reach Anjaneri Base Village",
                    description:
                        "Begin your journey from Anjaneri village. Get ready for the trek, arrange your essentials and check the local trail conditions.",
                },
                {
                    stop: "Stop 2",
                    title: "Explore Anjaneri Hills",
                    description:
                        "Start the uphill trek through rocky paths and steps while enjoying the surrounding Sahyadri landscape.",
                },
                {
                    stop: "Stop 3",
                    title: "Anjani Mata Temple",
                    description:
                        "Visit the temple associated with Anjani Mata and the traditional belief that Anjaneri is the birthplace of Lord Hanuman.",
                },
                {
                    stop: "Stop 4",
                    title: "Enjoy the Hilltop Views",
                    description:
                        "Spend some time enjoying the scenic surroundings before carefully making your way back to the base village.",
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
            Trek duration and accessibility may vary with weather,
            fitness and local conditions. Follow local guidance
            and avoid trekking during unsafe weather.
        </p>
    </div>
</section>


            {/* HIGHLIGHTS */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Why Visit Anjaneri?
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            A Perfect Blend of Adventure, Nature & Heritage
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Anjaneri offers more than just a trek. Its
                            religious traditions, historical remains and
                            natural landscapes make it a memorable destination
                            near Nashik.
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
                        Your Adventure Starts Here
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Ready to Explore Anjaneri Hills?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Plan your Anjaneri visit with YatraGo.
                        Experience the hill trails, spiritual heritage
                        and beautiful landscapes near Nashik.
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
