import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export const metadata = {
  title: "Tour not found",
};

export default function TourNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <div className="rounded-full bg-orange-50 p-4 text-[#C25E00]">
        <MapPin size={36} />
      </div>

      <h1 className="mt-4 text-2xl font-extrabold text-[#101936]">
        Tour Package Not Found
      </h1>

      <p className="mt-2 max-w-md text-sm text-gray-600">
        The tour you are looking for may have been updated or moved.
      </p>

      <Link
        href="/tours"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#101936] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a2652] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2"
      >
        <ArrowLeft size={16} /> Explore All Tours
      </Link>
    </main>
  );
}