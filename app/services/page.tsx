import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Services | DRLUXCAR",
  description:
    "Explore DRLUXCAR's full range of chauffeured services across the San Francisco Bay Area — airport transfers, corporate travel, weddings, wine country tours and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Every Journey, Perfected"
        description="From a quick airport transfer to a full day in wine country, every DRLUXCAR service is built around precision, comfort and discretion."
      />
      <ServicesGrid />
      <CTA />
    </>
  );
}
