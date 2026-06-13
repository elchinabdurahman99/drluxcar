"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/components/ui/AnimatedSection";
import ServiceCard from "@/components/ui/ServiceCard";
import type { Service } from "@/lib/services";

export default function RelatedServices({ services }: { services: Service[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </motion.div>
  );
}
