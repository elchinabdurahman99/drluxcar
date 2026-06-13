import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact | DRLUXCAR",
  description: "Request a quote or get in touch with the DRLUXCAR team — available around the clock for the Bay Area and beyond.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact DRLUXCAR"
        title="We're Ready When You Are"
        description="Available 24/7 across the Bay Area — reach out by phone or send your trip details below for a free quote."
      />
      <ContactSection />
    </>
  );
}
