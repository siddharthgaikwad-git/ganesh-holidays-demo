import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Bus, Utensils, BedDouble, MapPinned, ShieldCheck, CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import { tours } from "@/data/tours";
import { contact } from "@/lib/contact";

const getTour = (slug) => tours.find((t) => t.slug === slug);
// tour.inclusions च्या क्रमानेच icons
const icons = [Bus, Utensils, BedDouble, MapPinned, ShieldCheck];

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return { title: "यात्रा सापडली नाही" };

  const title = `${tour.title} | गणेश हॉलिडेज`;
  const description = `${tour.title}, ${tour.duration}. गणेश हॉलिडेज, पुणे.`;
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, images: [tour.image] },
  };
}

export default function TourDetailsPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <TourDetails params={params} />
    </Suspense>
  );
}

function Heading({ children }) {
  return (
    <h2 className="mb-5 border-l-4 border-amber-400 pl-3 text-2xl font-extrabold text-[#8E1F4F]">
      {children}
    </h2>
  );
}

async function TourDetails({ params }) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `नमस्कार गणेश हॉलिडेज, मला ${tour.title} बद्दल माहिती हवी आहे.`
  )}`;

  const facts = [
    { icon: CalendarDays, text: "२८ जानेवारी २०२७" },
    { icon: Clock, text: tour.duration },
    { icon: MapPin, text: "केसनंद, पुणे" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F6] pb-28 text-[#3F3F44]">
      <header className="bg-gradient-to-br from-[#4A0E29] to-[#A32A5C] px-4 pb-24 pt-6 text-white">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="font-semibold text-pink-100">← मुख्य पान</Link>
          <p className="mt-8 font-semibold text-amber-300">श्रद्धा • दर्शन • आनंद</p>
          <h1 className="mt-2 text-4xl font-extrabold leading-normal sm:text-6xl">{tour.title}</h1>
          <ul className="mt-4 flex flex-wrap gap-3">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-semibold">
                <Icon size={18} aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-12 px-4">
        <section className="-mt-14 grid gap-3 sm:grid-cols-3">
          {[
            ["वरची सीट", "₹१५,९९९", "प्रति व्यक्ती"],
            ["खालची सीट", "₹१४,९९९", "प्रति व्यक्ती"],
            ["बुकिंग ॲडव्हान्स", "₹५,०००", "सीट बुक करण्यासाठी"],
          ].map(([label, price, note]) => (
            <div key={label} className="rounded-2xl border-t-4 border-amber-400 bg-white p-5 text-center shadow-lg">
              <p className="font-semibold">{label}</p>
              <p className="mt-1 text-3xl font-extrabold text-[#8E1F4F]">{price}</p>
              <p className="text-sm text-gray-500">{note}</p>
            </div>
          ))}
        </section>

        <section>
          <Heading>{tour.highlights.length.toLocaleString("mr-IN")} दर्शन स्थळे</Heading>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tour.highlights.map((place, i) => (
              <li
                key={place}
                tabIndex={0}
                className="group flex cursor-pointer items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#EAD7DF] transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-[#C8405F] focus:ring-2 focus:ring-[#8E1F4F] focus:outline-none active:scale-95"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8E1F4F] font-bold text-white transition duration-500 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-[#4A0E29] group-focus:bg-amber-400 group-focus:text-[#4A0E29]">
                  {(i + 1).toLocaleString("mr-IN")}
                </span>
                <span className="font-semibold transition-colors group-hover:text-[#8E1F4F]">
                  {place}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <Heading>सुविधा</Heading>
          <ul className="flex flex-wrap gap-3">
            {tour.inclusions.map((item, i) => {
              const Icon = icons[i] ?? ShieldCheck;
              return (
                <li key={item} className="flex grow basis-64 items-center gap-3 rounded-2xl bg-[#FBEFF3] p-4 font-semibold">
                  <Icon className="shrink-0 text-[#C8405F]" size={28} aria-hidden="true" />
                  {item}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="grid items-center gap-6 md:grid-cols-2">
          <Image
            src={tour.image}
            alt={`${tour.title} पोस्टर`}
            width={1254}
            height={1254}
            className="h-auto w-full rounded-2xl shadow-lg"
          />
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <Heading>संपर्क</Heading>
            <p className="text-lg font-bold">सौ. सीताताई रामचंद्र जाधव</p>
            {["9834693497", "9011798892"].map((number) => (
              <a key={number} href={`tel:+91${number}`} className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#8E1F4F] py-3 font-bold text-[#8E1F4F]">
                <Phone size={18} aria-hidden="true" /> {number}
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white p-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto block max-w-xl rounded-xl bg-[#0F7A43] py-3 text-center font-bold text-white"
        >
          WhatsApp वर चौकशी करा
        </a>
      </div>
    </main>
  );
}