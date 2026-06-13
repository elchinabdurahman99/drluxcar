import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import AboutContent from "@/components/sections/AboutContent";
import Stats from "@/components/sections/Stats";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About Us | DRLUXCAR",
  description: "Learn how DRLUXCAR became the Bay Area's trusted name in chauffeured transportation — our story, our values and our standards.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About DRLUXCAR"
        title="Hospitality, Refined For The Road"
        description="A Bay Area chauffeur company built on punctuality, discretion and a genuine care for every passenger we drive."
      />
      <AboutContent />
      <Stats />
      <CTA />
    </>
  );
}
