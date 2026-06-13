"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { iconMap } from "./icon-map";
import { staggerItem } from "./AnimatedSection";
import type { Service } from "@/lib/services";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon];

  return (
    <motion.div variants={staggerItem}>
      <Link
        href={`/services/${service.slug}`}
        className="card-hover hairline group flex h-full flex-col gap-5 rounded-2xl bg-white p-7 sm:p-8"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-cream)] text-[var(--color-gold)] transition-colors duration-300 group-hover:bg-[var(--color-gold)] group-hover:text-white">
          {Icon && <Icon size={26} strokeWidth={1.75} />}
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{service.shortDescription}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold-dark)]">
          Learn more
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </Link>
    </motion.div>
  );
}
