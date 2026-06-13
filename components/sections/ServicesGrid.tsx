"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/services";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";

export default function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-[var(--color-cream)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="What We Offer"
          title="Tailored Rides For Every Occasion"
          description="From early-morning airport runs to all-day wine country itineraries, every DRLUXCAR service is built around precision, comfort and discretion."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </motion.div>

        {limit && (
          <div className="mt-12 flex justify-center">
            <Button href="/services">View All Services</Button>
          </div>
        )}
      </div>
    </section>
  );
}
