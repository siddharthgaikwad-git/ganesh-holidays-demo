
import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Igatpuri Travel Guide | Waterfalls, Forts & Places to Visit | YatraGo",
    description:
        "Explore Igatpuri near Nashik. Discover Tringalwadi Fort, Camel Valley, Bhatsa River Valley, Vihigaon Waterfall and Dhamma Giri.",
    alternates: {
        canonical: "/destinations/igatpuri",
    },
};

const igatpuriSlides = [
    {
        src: "/images/gallery/igatpuri.webp",
        title: "Discover the Misty Beauty of Igatpuri",
        tag: "Nature & Hill Station",
        location: "Igatpuri, Nashik",
    },
    {
        src: "/images/gallery/brahmgiri.webp",
        title: "Experience the Scenic Sahyadri Mountains",
        tag: "Mountain Landscapes",
        location: "Nashik District",
    },
    {
        src: "/images/gallery/anjaneri.webp",
        title: "Explore the Beautiful Western Ghats",
        tag: "Trekking & Adventure",
        location: "Nashik Region",
    },
    {
        src: "/images/gallery/Nashik.webp",
        title: "Explore the Natural Beauty of Nashik",
        tag: "Nearby Destination",
        location: "Nashik, Maharashtra",
    },
];

const attractions = [
    {
        name: "Tringalwadi Fort",
        category: "Trekking & Heritage",
        duration: "3–4 Hours",
        description:
            "Explore the historic hill fort situated around 3,000 feet above sea level. Its trekking trail, ancient remains and panoramic views make it a favourite among adventure and history enthusiasts.",
        image: "/images/gallery/tringalwadi-fort.webp",
        imageAlt: "Scenic mountain landscape in the Igatpuri region",
    },
    {
        name: "Camel Valley",
        category: "Nature & Photography",
        duration: "1–2 Hours",
        description:
            "Enjoy beautiful views of deep valleys, mist-covered mountains and seasonal waterfalls. Camel Valley is especially scenic during the monsoon season.",
        image: "/images/gallery/camel-valley.webp",
        imageAlt: "Igatpuri valley landscape",
    },
    {
        name: "Bhatsa River Valley",
        category: "Nature & Scenic Views",
        duration: "1–2 Hours",
        description:
            "Spend time surrounded by lush hills, rocky landscapes and beautiful valley views. The area is a peaceful stop for nature lovers and photographers.",
        image: "/images/gallery/igatpuri.webp",
        imageAlt: "Green mountain valley in the Sahyadri region",
    },
    {
        name: "Ghatandevi Temple",
        category: "Spiritual",
        duration: "30–60 Minutes",
        description:
            "Visit the temple dedicated to Ghatandevi, regarded as the guardian goddess of the ghats. The peaceful temple is surrounded by impressive mountain scenery.",
        image: "/images/gallery/ghatandevi-temple.webp",
        imageAlt: "Natural surroundings in the Igatpuri region",
    },
    {
        name: "Dhamma Giri",
        category: "Meditation & Spirituality",
        duration: "As Permitted",
        description:
            "Discover the renowned Vipassana International Academy, an important meditation centre in Igatpuri. Visitors should check campus access and visitor guidelines before planning a visit.",
        image: "/images/gallery/dhamma-giri.webp",
        imageAlt: "Peaceful landscape around Igatpuri",
    },
    {
        name: "Vihigaon Waterfall",
        category: "Waterfall & Adventure",
        duration: "1–2 Hours",
        description:
            "Enjoy the seasonal waterfall surrounded by forest and rocky landscapes. During suitable conditions, the area is also known for adventure activities such as rappelling.",
        image: "/images/gallery/vihigaon-waterfall.webp",
        imageAlt: "Waterfall and green landscape in the Igatpuri region",
    },
];

const quickFacts = [
    { label: "Best Time to Visit", value: "October to February" },
    { label: "Distance from Nashik", value: "Approximately 45–60 km" },
    { label: "Nearest Railway Station", value: "Igatpuri Railway Station" },
    { label: "Ideal Trip Duration", value: "1–2 Days" },
];

const experiences = [
    {
        name: "Mountain Trekking",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-10 4 5 3-4 5 9H3zM9 10l2-4 3 5" />
            </svg>
        ),
    },
    {
        name: "Waterfall Views",
        icon: (
            <svg className="h-4 w-4 text-[#5141C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v5m-5 1v4m10-4v4M5 17a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
            </svg>
        ),
    },
    {
        name: "Peaceful Retreats",
        icon: (
            <svg className="h-4 w-4 text-[#C25E00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c4-3 7-7 7-11a7 7 0 10-14 0c0 4 3 8 7 11zM12 10v5m-2-3h4" />
            </svg>
        ),
    },
];

const highlights = [
    "Scenic hill station in the Sahyadri mountain range",
    "Historic Tringalwadi Fort and trekking trails",
    "Beautiful Camel Valley and Bhatsa River Valley",
    "Home to the renowned Dhamma Giri meditation centre",
    "Seasonal waterfalls and monsoon landscapes",
    "A peaceful weekend getaway near Nashik and Mumbai",
];

export default function IgatpuriPage() {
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
                            Discover the Natural Beauty of{" "}
                            <span className="text-[#FF8500]">Igatpuri</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            Escape into the peaceful hills of Igatpuri.
                            Experience misty mountain landscapes, scenic
                            valleys, seasonal waterfalls and historic forts.
                            Whether you love trekking, nature or quiet
                            getaways, Igatpuri offers a refreshing escape
                            in the Sahyadri mountains.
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
                            slides={igatpuriSlides}
                            ariaLabel="Igatpuri Highlights"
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
                            Where Misty Mountains Meet Tranquility
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Igatpuri is a beautiful hill station in Nashik
                            district, Maharashtra, nestled in the Western
                            Ghats. Surrounded by the Sahyadri mountain range,
                            the region is known for its cool climate,
                            mist-covered hills, forests and scenic valleys.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The destination has something for every kind
                            of traveller. Adventure lovers can explore
                            Tringalwadi Fort and nearby trekking trails,
                            while nature enthusiasts can enjoy Camel Valley,
                            Bhatsa River Valley and seasonal waterfalls.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Igatpuri is also home to Dhamma Giri, a renowned
                            Vipassana meditation centre. Its combination
                            of natural beauty, historical landmarks and
                            peaceful surroundings makes it a popular
                            weekend getaway near Nashik and Mumbai.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/igatpuri.webp"
                            alt="Igatpuri hill station and Sahyadri mountain landscape"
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
                            Popular Places to Explore in Igatpuri
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            From historic forts and peaceful temples
                            to beautiful valleys and waterfalls,
                            discover the best of Igatpuri.
                        </p>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
                                        sizes="(max-width: 768px) 100vw, 33vw"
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

            {/* NATURE & ADVENTURE */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Nature & Adventure
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            Experience the Outdoors in Igatpuri
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Igatpuri is a favourite destination for
                            travellers who enjoy the outdoors. Trek
                            through the historic trails of Tringalwadi
                            Fort, explore scenic valleys and experience
                            the seasonal waterfalls that bring the
                            surrounding hills to life.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            The monsoon transforms the region with lush
                            greenery, mist and flowing waterfalls.
                            Winter is also a pleasant time for sightseeing
                            and outdoor exploration. Always consider
                            weather and trail conditions before planning
                            adventure activities.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#101936] p-8 text-white shadow-xl sm:p-10">
                        <h3 className="text-2xl font-bold">
                            Travel & Adventure Tips
                        </h3>

                        <ul className="mt-7 space-y-5 text-sm leading-6 text-gray-300">
                            {[
                                "Wear comfortable shoes for trekking and nature walks.",
                                "Carry drinking water, snacks and basic essentials.",
                                "Carry rain protection during the monsoon.",
                                "Check waterfall access and local weather before visiting.",
                                "Choose guided support for challenging trekking and adventure activities.",
                            ].map((tip) => (
                                <li key={tip} className="flex gap-3">
                                    <span className="font-bold text-[#FF8500]">✓</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 h-1 w-16 rounded-full bg-[#FF8500]" />
                        <p className="mt-4 text-xs leading-6 text-gray-400">
                            Outdoor activities and access to natural
                            attractions may change with weather,
                            rainfall and local safety conditions.
                            Follow local guidance.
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
                            A Day Around Igatpuri
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
                            A flexible sightseeing idea to experience
                            the natural beauty and heritage of Igatpuri.
                            Actual timings depend on weather, travel
                            time and local access conditions.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {[
                            {
                                stop: "Stop 1",
                                title: "Explore Tringalwadi Fort",
                                description:
                                    "Begin your day with a visit to the historic Tringalwadi Fort. Enjoy the surrounding mountain scenery and explore the fort area if trail conditions permit.",
                            },
                            {
                                stop: "Stop 2",
                                title: "Discover Camel Valley",
                                description:
                                    "Continue towards Camel Valley and enjoy the beautiful views of the surrounding cliffs, hills and seasonal waterfalls.",
                            },
                            {
                                stop: "Stop 3",
                                title: "Visit Ghatandevi Temple",
                                description:
                                    "Spend some peaceful time at Ghatandevi Temple, surrounded by the impressive mountain landscape of the Western Ghats.",
                            },
                            {
                                stop: "Stop 4",
                                title: "Enjoy Bhatsa River Valley",
                                description:
                                    "End your sightseeing day with a visit to Bhatsa River Valley. Enjoy the scenic surroundings before starting your return journey.",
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
                        Fort access, waterfall conditions and travel times
                        may vary. Some attractions may require a separate
                        visit or additional time. Follow local guidance
                        and avoid unsafe areas during heavy rainfall.
                    </p>
                </div>
            </section>

            {/* HIGHLIGHTS */}
            <section className="bg-[#F8F8FC] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Why Visit Igatpuri?
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            A Perfect Escape into Nature & Adventure
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Igatpuri brings together everything that
                            makes a hill station special. Its misty
                            landscapes, historic forts, peaceful
                            surroundings and seasonal waterfalls
                            create a memorable getaway for every
                            kind of traveller.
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
                        Your Getaway Starts Here
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Ready to Explore Igatpuri?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Plan your Igatpuri getaway with YatraGo.
                        Discover misty mountains, scenic valleys,
                        historic forts and peaceful natural escapes
                        in the heart of the Sahyadri range.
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
