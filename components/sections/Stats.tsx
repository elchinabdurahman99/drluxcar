"use client";

import { motion } from "framer-motion";
import { Users, Calendar, Plane, Star } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { staggerContainer, staggerItem } from "@/components/ui/AnimatedSection";

const stats = [
  { icon: Users, value: 8500, suffix: "+", label: "Clients Driven" },
  { icon: Calendar, value: 12, suffix: "+", label: "Years of Experience" },
  { icon: Plane, value: 3, suffix: "", label: "Bay Area Airports" },
  { icon: Star, value: 5, suffix: ".0", label: "Average Rating" },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-gold)] py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white" />
        <div className="absolute right-10 bottom-0 h-48 w-48 rounded-full border border-white" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4 lg:px-10"
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={i} variants={staggerItem} className="flex flex-col items-center gap-3 text-center text-white">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                <Icon size={26} />
              </div>
              <div className="font-display text-3xl font-bold sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/85 sm:text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
