"use client";

import { motion } from "framer-motion";
import { fleet } from "@/lib/fleet";
import VehicleCard from "@/components/ui/VehicleCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";

export default function Fleet({ limit }: { limit?: number }) {
  const list = limit ? fleet.slice(0, limit) : fleet;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Travel In Distinguished Comfort"
          description="Each vehicle is detailed before every booking and equipped to keep you comfortable, connected and relaxed — from solo executive transfers to full group itineraries."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2"
        >
          {list.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </motion.div>

        {limit && (
          <div className="mt-12 flex justify-center">
            <Button href="/fleet">View Full Fleet</Button>
          </div>
        )}
      </div>
    </section>
  );
}
