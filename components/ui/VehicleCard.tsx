"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Briefcase } from "lucide-react";
import { staggerItem } from "./AnimatedSection";
import Button from "./Button";
import type { Vehicle } from "@/lib/fleet";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <motion.div
      variants={staggerItem}
      className="card-hover hairline group flex flex-col overflow-hidden rounded-2xl bg-white"
    >
      <div className="relative h-56 w-full overflow-hidden sm:h-64">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold-dark)] backdrop-blur">
          {vehicle.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">{vehicle.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">{vehicle.description}</p>
        <div className="flex items-center gap-6 text-sm text-[var(--color-ink-soft)]">
          <span className="flex items-center gap-2">
            <Users size={18} className="text-[var(--color-gold)]" /> {vehicle.passengers} passengers
          </span>
          <span className="flex items-center gap-2">
            <Briefcase size={18} className="text-[var(--color-gold)]" /> {vehicle.luggage} bags
          </span>
        </div>
        <Button href="/contact" variant="secondary" className="mt-2 w-full sm:w-auto">
          Book This Vehicle
        </Button>
      </div>
    </motion.div>
  );
}
