import Hero from "@/components/home/Hero";
import FeaturedTours from "@/components/home/FeaturedTours";
import CabServices from "@/components/home/CabServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import Gallery from "@/components/home/Gallery";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedTours />
      <CabServices />
      <WhyChooseUs />
      <HowItWorks />
      <Gallery />
      <Testimonials />
      <FAQ />
       <FinalCTA />
      <Footer />
    </main>
  );
}