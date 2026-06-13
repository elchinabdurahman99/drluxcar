import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServiceAreaGrid from "@/components/sections/ServiceAreaGrid";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Service Area | DRLUXCAR",
  description: "DRLUXCAR provides chauffeured transportation across San Francisco, the Peninsula, Silicon Valley, the East Bay and Wine Country.",
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Where We Drive"
        title="Covering The Bay Area & Beyond"
        description="From San Francisco's hills to Silicon Valley's campuses and the vineyards of Napa — wherever your journey leads, a DRLUXCAR chauffeur is ready."
      />
      <ServiceAreaGrid />
      <CTA />
    </>
  );
}
