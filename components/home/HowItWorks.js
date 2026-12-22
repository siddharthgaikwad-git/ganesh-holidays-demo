import { MapPin, MessageCircle, CalendarCheck } from "lucide-react";

const steps = [
  { title: "सीट निवडा", description: "वरची किंवा खालची सीट आणि प्रवासी संख्या निवडा.", icon: MapPin },
  { title: "WhatsApp वर चौकशी करा", description: "तुमचे प्रश्न विचारा आणि सीट उपलब्ध आहे का ते तपासा.", icon: MessageCircle },
  { title: "बुकिंग निश्चित करा", description: "₹५,००० ॲडव्हान्स देऊन सीट बुक करा.", icon: CalendarCheck },
];

export default function HowItWorks() {
  return (
    <section className="bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-2xl font-extrabold text-[#8E1F4F] sm:text-3xl">
          बुकिंग कसे करावे?
        </h2>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(({ title, description, icon: Icon }, i) => (
            <li key={title} className="flex flex-col items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FBEFF3]">
                <Icon className="h-9 w-9 text-[#8E1F4F]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#3F3F44]">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-gray-600">{description}</p>
            </li>
          ))}
        </ol>

        <a
          href="#hero"
          className="mt-10 inline-block rounded-full bg-[#8E1F4F] px-6 py-3 font-bold text-white hover:bg-[#5C1233]"
        >
          सीट निवडा
        </a>
      </div>
    </section>
  );
}