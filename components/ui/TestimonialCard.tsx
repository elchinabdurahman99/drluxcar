"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { staggerItem } from "./AnimatedSection";
import type { Testimonial } from "@/lib/testimonials";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div variants={staggerItem} className="card-hover hairline flex h-full flex-col gap-5 rounded-2xl bg-white p-7 sm:p-8">
      <Quote className="text-[var(--color-gold)]" size={32} strokeWidth={1.5} />
      <p className="flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />
        ))}
      </div>
      <div>
        <p className="font-display text-base font-semibold text-[var(--color-ink)]">{testimonial.name}</p>
        <p className="text-xs uppercase tracking-wider text-[var(--color-ink-soft)]">{testimonial.role}</p>
      </div>
    </motion.div>
  );
}
