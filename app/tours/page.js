import Image from "next/image";
import Link from "next/link";
import { tours } from "@/data/tours";
import Footer from "@/components/layout/Footer";

export const metadata = { title: { absolute: "आमच्या यात्रा | गणेश हॉलिडेज" } };

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-[#FBEFF3]">
      <section className="bg-[#8E1F4F] px-5 py-12 text-center text-white">
        <h1 className="text-3xl font-extrabold sm:text-4xl">आमच्या यात्रा</h1>
        <p className="mt-2">श्रद्धा, दर्शन, आनंद</p>
      </section>

      <section className="mx-auto flex max-w-5xl flex-wrap justify-center gap-5 px-5 py-10">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={`/tours/${tour.slug}`}
            className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow"
          >
            <Image
              src={tour.image}
              alt={tour.title}
              width={600}
              height={600}
              className="h-auto w-full"
            />
            <div className="p-4 text-[#3F3F44]">
              <h2 className="text-xl font-bold">{tour.title}</h2>
              <p className="mt-1">{tour.duration}</p>
              <p className="mt-2 text-lg font-extrabold text-[#8E1F4F]">
                {tour.price} पासून
              </p>
              <p className="mt-3 rounded-xl bg-[#8E1F4F] py-2.5 text-center font-bold text-white">
                पूर्ण माहिती पहा
              </p>
            </div>
          </Link>
        ))}
      </section>

      <Footer />
    </main>
  );
}