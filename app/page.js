import Hero from "@/components/home/Hero";
import FeaturedTours from "@/components/home/FeaturedTours";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/layout/Footer";
import TourBanner from "@/components/home/TourBanner";


export default function Home() {
  return (
    <main>
      <TourBanner />
      <Hero />
      <FeaturedTours />
      <WhyChooseUs />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}