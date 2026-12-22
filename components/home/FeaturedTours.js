
const tourDetails = [
    { label: "यात्रेची तारीख", value: "२८ जानेवारी २०२७" },
    { label: "कालावधी", value: "९–१० दिवस" },
    { label: "प्रस्थान ठिकाण", value: "केसनंद, पुणे" },
];

export default function FeaturedTours() {
    return (
        <section
            id="gujarat-darshan"
            className="bg-white px-5 py-16 sm:px-8 md:py-20"
        >
            <div className="mx-auto max-w-6xl">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold tracking-wide text-[#C8405F]">
                        गुजरात दर्शन यात्रा
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#8E1F4F] sm:text-3xl">
                        यात्रेची माहिती
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#3F3F44] sm:text-base">
                        गुजरात दर्शन यात्रेसंबंधी महत्त्वाची माहिती,
                        प्रवासाची तारीख आणि उपलब्ध सीटचे दर येथे पाहा.
                    </p>
                </div>

                <div className="mt-9 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
                    <div className="border-t border-[#EAD5DE]">
                        {tourDetails.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-col gap-1 border-b border-[#EAD5DE] py-5 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <span className="text-sm text-[#66666B]">
                                    {item.label}
                                </span>

                                <span className="text-base font-semibold text-[#3F3F44]">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#FBEFF3] p-6 sm:p-8">
                        <h3 className="text-lg font-bold text-[#8E1F4F]">
                            सीटप्रमाणे प्रवास शुल्क
                        </h3>

                        <div className="mt-6 flex items-center justify-between border-b border-[#E7C9D4] pb-4">
                            <span className="text-sm text-[#3F3F44]">
                                वरची सीट
                            </span>
                            <span className="text-xl font-bold text-[#8E1F4F]">
                                ₹१५,९९९
                            </span>
                        </div>

                        <div className="flex items-center justify-between border-b border-[#E7C9D4] py-4">
                            <span className="text-sm text-[#3F3F44]">
                                खालची सीट
                            </span>
                            <span className="text-xl font-bold text-[#8E1F4F]">
                                ₹१४,९९९
                            </span>
                        </div>

                        <p className="mt-5 text-sm leading-6 text-[#55555A]">
                            बुकिंग आणि सीट उपलब्धतेसंबंधी अधिक माहितीसाठी
                            आमच्याशी WhatsApp वर संपर्क साधा.
                        </p>

                        <a
                            href="#booking"
                            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#8E1F4F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#74183F]"
                        >
                            सीट बुकिंग चौकशी करा
                        </a>
                    </div>
                </div>
                <div className="mt-10 text-center">
                    <h3 className="text-xl font-bold text-[#8E1F4F]">प्रमुख दर्शन स्थळे</h3>

                    <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                        {[
                            "सोमनाथ ज्योतिर्लिंग",
                            "द्वारका, बेट द्वारका",
                            "नागेश्वर ज्योतिर्लिंग",
                            "दत्त मंदिर, गिरनार",
                            "स्टॅच्यू ऑफ युनिटी",
                            "सप्तशृंगी देवी, वणी",
                        ].map((place) => (
                            <li key={place} className="rounded-xl bg-[#FBEFF3] px-3 py-4 font-semibold text-[#3F3F44]">
                                {place}
                            </li>
                        ))}
                    </ul>

                    <a
                        href="/tours/gujarat-darshan"
                        className="mt-6 inline-block rounded-full bg-[#8E1F4F] px-6 py-3 font-bold text-white hover:bg-[#5C1233]"
                    >
                        सर्व १८ स्थळे आणि संपूर्ण माहिती पहा
                    </a>
                </div>
            </div>
        </section>
    );
}
