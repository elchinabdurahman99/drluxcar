import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import Stats from "@/components/sections/Stats";
import BrandPillars from "@/components/sections/BrandPillars";
import Fleet from "@/components/sections/Fleet";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import AboutTeaser from "@/components/sections/AboutTeaser";
import FAQ from "@/components/sections/FAQ";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid limit={6} />
      <Stats />
      <BrandPillars />
      <Fleet limit={2} />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
      <AboutTeaser />
      <FAQ />
      <ContactSection />
    </>
  );
}
