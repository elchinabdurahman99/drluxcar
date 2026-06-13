import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Fleet from "@/components/sections/Fleet";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Fleet | DRLUXCAR",
  description: "Explore the DRLUXCAR fleet — Cadillac Escalade, Lincoln Navigator L, Mercedes-Benz S-Class and Executive Sprinter Vans.",
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="A Fleet Built For Comfort"
        description="From executive sedans to extended SUVs and group vans — every vehicle is selected for a quiet ride and a flawless presentation."
      />
      <Fleet />
      <CTA />
    </>
  );
}
