import { Bus, Utensils, BedDouble, MapPinned, ShieldCheck } from "lucide-react";

const benefits = [
  { title: "लक्झरी स्लीपर बस", description: "आरामदायी प्रवास", icon: Bus },
  { title: "शुद्ध शाकाहारी जेवण", description: "सकाळी नाश्ता, दुपारी व रात्री जेवण", icon: Utensils },
  { title: "मुक्काम व्यवस्था", description: "४ जणांसाठी शेअरिंग रूम", icon: BedDouble },
  { title: "अनुभवी मार्गदर्शक", description: "संपूर्ण यात्रेत मार्गदर्शन", icon: MapPinned },
  { title: "प्रवास विमा", description: "यात्रेसाठी विम्याची सोय", icon: ShieldCheck },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FBEFF3] px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center text-2xl font-extrabold text-[#8E1F4F] sm:text-3xl">
          यात्रेतील सुविधा
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {benefits.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="flex w-[calc(50%-0.5rem)] flex-col items-center rounded-2xl border border-[#EAD7DF] bg-white px-3 py-6 text-center md:w-52"
            >
              <Icon className="mb-3 h-8 w-8 text-[#C8405F]" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="text-base font-bold text-[#3F3F44]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}