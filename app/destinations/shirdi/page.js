
import Image from "next/image";
import Link from "next/link";
import DestinationHeroCarousel from "@/components/destinations/DestinationHeroCarousel";

export const metadata = {
    title: "Explore Shirdi | Sai Baba Temple, Places to Visit & Travel Guide | YatraGo",
    description:
        "Explore Shirdi with YatraGo. Discover Sai Baba Samadhi Mandir, Dwarkamai, Gurusthan, Chavadi and Lendi Baug. Plan your Shirdi trip.",
    alternates: {
        canonical: "/destinations/shirdi",
    },
};

const shirdiSlides = [
    {
        src: "/images/gallery/shirdi.webp",
        title: "The Sacred Land of Sai Baba",
        tag: "Spiritual Destination",
        location: "Shirdi, Maharashtra",
    },
    {
        src: "/images/gallery/samadhi-mandir.webp",
        title: "Sai Baba Samadhi Mandir",
        tag: "Sacred Shrine",
        location: "Shirdi",
    },
    {
        src: "/images/gallery/dwarkamai.webp",
        title: "The Historic Dwarkamai",
        tag: "Spiritual Heritage",
        location: "Shirdi",
    },
    {
        src: "/images/gallery/chavadi.webp",
        title: "The Sacred Chavadi",
        tag: "Historic Landmark",
        location: "Shirdi",
    },
    {
        src: "/images/gallery/lendi-baug.webp",
        title: "Peaceful Lendi Baug",
        tag: "Garden & Heritage",
        location: "Shirdi",
    },
];

const attractions = [
    {
        name: "Sai Baba Samadhi Mandir",
        category: "Spiritual",
        duration: "1–2 Hours",
        description:
            "The main shrine of Shirdi, where Sai Baba's Samadhi is located. It is the central place of worship for devotees visiting the town.",
        image: "/images/gallery/samadhi-mandir.webp",
    },
    {
        name: "Dwarkamai",
        category: "Historic & Spiritual",
        duration: "30–45 Minutes",
        description:
            "The mosque where Sai Baba spent a significant part of his life. The sacred Dhuni makes it an important place to visit.",
        image: "/images/gallery/dwarkamai.webp",
    },
    {
        name: "Gurusthan",
        category: "Spiritual Heritage",
        duration: "20–30 Minutes",
        description:
            "A sacred spot associated with Sai Baba's early days in Shirdi, recognised by its Neem tree.",
        image: "/images/gallery/gurusthan.webp",
    },
    {
        name: "Lendi Baug",
        category: "Peaceful Retreat",
        duration: "20–30 Minutes",
        description:
            "A garden associated with Sai Baba, where he is believed to have spent time.",
        image: "/images/gallery/lendi-baug.webp",
    },
    {
        name: "Chavadi",
        category: "Historic",
        duration: "20–30 Minutes",
        description:
            "An important place in Sai Baba's life, where he used to rest on alternate nights.",
        image: "/images/gallery/chavadi.webp",
    },
];

const highlights = [
    "Home to the sacred Samadhi Mandir of Shri Sai Baba",
    "Explore Dwarkamai, Gurusthan and other historic landmarks",
    "Experience the spiritual atmosphere and teachings of Sai Baba",
    "Visit important places connected with Sai Baba's life and legacy",
];

const quickFacts = [
    { label: "Best Time to Visit", value: "October to March" },
    { label: "Ideal Trip Duration", value: "1 Day" },
    { label: "Nearest Railhead", value: "Sainagar Shirdi" },
    { label: "Airport", value: "Shirdi Airport" },
];

const experiences = [
    {
        name: "Sai Baba Darshan",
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
                    d="M12 3l8 7v11H4V10l8-7zM9 21v-6h6v6"
                />
            </svg>
        ),
    },
    {
        name: "Spiritual Heritage",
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
                    d="M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6"
                />
            </svg>
        ),
    },
    {
        name: "Peaceful Gardens",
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
                    d="M12 21v-9m0 4c-5 0-8-3-8-8 5 0 8 3 8 8zm0-3c0-5 3-8 8-8 0 5-3 8-8 8z"
                />
            </svg>
        ),
    },
];

export default function ShirdiPage() {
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
                            Discover the Spiritual Heritage of{" "}
                            <span className="text-[#FF8500]">Shirdi</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
                            From the sacred Sai Baba Samadhi Mandir to the
                            historic Dwarkamai and peaceful Lendi Baug,
                            discover the spiritual landmarks and timeless
                            heritage of Shirdi.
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

                    {/* Hero Right Carousel */}
                    <div className="relative px-2 py-4 sm:px-4">
                        <DestinationHeroCarousel
                            slides={shirdiSlides}
                            ariaLabel="Shirdi Highlights"
                        />
                    </div>
                </div>

                {/* Decorative Backdrop */}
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
                            Discover the Legacy of Sai Baba
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            Shirdi is a well-known pilgrimage town in
                            Maharashtra, associated with the life and
                            teachings of Shri Sai Baba. Devotees from
                            different parts of India and the world visit
                            this town throughout the year.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Sai Baba&apos;s teachings of Shraddha (faith) and
                            Saburi (patience) continue to inspire people.
                            He attained Mahasamadhi in Shirdi in 1918,
                            and his legacy remains at the heart of the town.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Beyond the Samadhi Mandir, visitors can explore
                            Dwarkamai, Gurusthan, Chavadi and Lendi Baug,
                            each connected with important moments from
                            Baba&apos;s life.
                        </p>
                    </div>

                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lg md:h-[420px]">
                        <Image
                            src="/images/gallery/shirdi.webp"
                            alt="Shirdi, the sacred pilgrimage destination of Sai Baba"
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
                            Popular Places to Visit in Shirdi
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Discover the sacred landmarks and historic
                            places associated with Sai Baba during
                            your visit to Shirdi.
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

            {/* HIGHLIGHTS */}
            <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="font-semibold uppercase tracking-widest text-[#C25E00]">
                            Why Visit Shirdi?
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101936] md:text-4xl">
                            A Meaningful Spiritual Journey for Every Visitor
                        </h2>

                        <p className="mt-5 leading-relaxed text-gray-600">
                            Shirdi offers a spiritual experience rooted
                            in the life and teachings of Sai Baba.
                            From visiting sacred shrines to exploring
                            historic landmarks, the town provides
                            a memorable pilgrimage experience.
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

            {/* CALL TO ACTION */}
            <section className="bg-[#101936] px-5 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="font-semibold uppercase tracking-widest text-[#FF8500]">
                        Your Journey Starts Here
                    </span>

                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Ready to Plan Your Shirdi Getaway?
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                        Plan your Shirdi visit with YatraGo.
                        Explore spiritual landmarks, discover local
                        experiences and make your journey memorable.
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
