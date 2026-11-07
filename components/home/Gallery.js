
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    src: "/images/gallery/nashik.webp",
    alt: "Nashik Godavari river and temples",
    title: "Nashik Darshan",
    location: "Nashik, Maharashtra",
    href: "/destinations/nashik",
  },
  {
    src: "/images/gallery/trimbakeshwar.webp",
    alt: "Trimbakeshwar temple",
    title: "Trimbakeshwar",
    location: "Sacred Jyotirlinga",
    href: "/destinations/trimbakeshwar",
  },
  {
    src: "/images/gallery/shirdi.webp",
    alt: "Shirdi Sai Baba temple",
    title: "Shirdi",
    location: "Sai Baba Temple",
    href: "/destinations/shirdi",
  },
  {
    src: "/images/gallery/anjaneri.webp",
    alt: "Anjaneri mountain landscape",
    title: "Anjaneri Hills",
    location: "Nature & Adventure",
    href: "/destinations/anjaneri",
  },
  {
    src: "/images/gallery/saptashrungi.webp",
    alt: "Saptashrungi temple",
    title: "Saptashrungi",
    location: "Sacred Hill Temple",
    href: "/destinations/saptashrungi",
  },
  {
    src: "/images/gallery/igatpuri.webp",
    alt: "Igatpuri green mountains",
    title: "Igatpuri",
    location: "Western Ghats",
    href: "/destinations/igatpuri",
  },
];

export default function Gallery() {
  return (
    <section className="overflow-hidden bg-[#FAFAFE] px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
              Explore Our Destinations
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101936] sm:text-3xl md:text-4xl">
              Travel Gallery
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
              From sacred temples to scenic mountain escapes,
              discover the beauty of Maharashtra with YatraGo.
            </p>
          </div>

          <Link
            href="/tours"
            className="hidden cursor-pointer items-center gap-2 rounded-full border border-[#D8D0FF] bg-white px-5 py-2.5 text-sm font-bold text-[#5141C8] transition-all duration-300 hover:border-[#5141C8] hover:bg-[#5141C8] hover:text-white sm:inline-flex"
          >
            Explore Tours
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">

          {galleryImages.map((image, index) => (
            <Link
              key={image.src}
              href={image.href}
              aria-label={`Explore ${image.title}`}
              className={`group relative block overflow-hidden rounded-2xl bg-[#EAE6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2 ${
                index === 0 || index === 5
                  ? "col-span-2 h-64 sm:h-72 md:col-span-1 md:h-64 lg:h-72"
                  : "h-64 sm:h-72 md:h-64 lg:h-72"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/90 via-[#101936]/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-orange-300 sm:text-xs">
                    {image.location}
                  </p>

                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {image.title}
                  </h3>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all duration-300 group-hover:border-[#FF8500] group-hover:bg-[#FF8500]">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          ))}

        </div>

        {/* Mobile CTA */}
        <Link
          href="/tours"
          className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8D0FF] bg-white py-3 text-sm font-bold text-[#5141C8] transition-all duration-300 hover:border-[#5141C8] hover:bg-[#5141C8] hover:text-white sm:hidden"
        >
          Explore All Tours
          <ArrowUpRight size={16} />
        </Link>

      </div>
    </section>
  );
}
