import Image from "next/image";
import Link from "next/link";

export default function TourBanner() {
    return (
        <section className="bg-[#FBEFF3] pt-[6px] sm:pt-[10px] mt-6">
            <div className="relative">
                <Image
                    src="/images/gujratyatra.webp"
                    alt="गुजरात दर्शन यात्रा"
                    width={0}
                    height={0}
                    sizes="100vw"
                    priority
                    className="hidden h-auto w-full md:block"
                />

                <div className="px-4 py-6 text-center lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center lg:py-0">
                    <div className="mx-auto w-auto max-w-xl rounded-3xl px-4 py-6">
                        <p className="font-bold text-red-700">॥ श्री गणेशाय नमः ॥</p>
                        <div className="mt-2">
                            <p className="text-4xl font-extrabold leading-tight text-[#A51F24] sm:text-7xl">
                                गणेश
                            </p>

                            <p className="text-3xl font-extrabold leading-tight text-[#030e23] sm:text-4xl">
                                हॉलिडेज
                            </p>
                        </div>
                        <p className="text-xl font-bold text-blue-900">आयोजित</p>

                        <div className="mt-5">
                            <p className="text-4xl font-extrabold leading-tight tracking-wide text-[#173B83] drop-shadow-sm sm:text-6xl">
                                गुजरात दर्शन
                            </p>

                            <div className="mx-auto mt-3 flex w-44 items-center gap-2">
                                <span className="h-px flex-1 bg-[#D6A52C]" />
                                <span className="h-2 w-2 rotate-45 bg-[#D6A52C]" />
                                <span className="h-px flex-1 bg-[#D6A52C]" />
                            </div>

                            <p className="mt-3 text-lg font-bold tracking-wide text-[#A51F24] sm:text-xl">
                                श्रद्धा • दर्शन • आनंद
                            </p>
                        </div>

                        <Link
                            href="/tours/gujarat-darshan"
                            className="mt-5 inline-block rounded-full bg-[#8E1F4F] px-8 py-3 text-lg font-bold text-white hover:bg-[#5C1233]"
                        >
                            सविस्तर पहा
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}