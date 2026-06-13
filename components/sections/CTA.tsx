"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative overflow-hidden rounded-[2rem] bg-[var(--color-gold)] px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border border-white/30" />
          <div className="pointer-events-none absolute -right-10 -bottom-20 h-64 w-64 rounded-full border border-white/30" />

          <div className="relative flex flex-col items-center gap-6">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              The Service You Deserve
            </h2>
            <p className="max-w-xl text-base text-white/85 sm:text-lg">
              Tell us where you&apos;re headed and we&apos;ll handle the rest. Free, no-obligation quotes
              available 24/7.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href="/contact" variant="ghost" className="!border-white !text-white hover:!bg-white hover:!text-[var(--color-gold-dark)]">
                Get A Free Quote <ArrowRight size={16} />
              </Button>
              <a
                href="tel:+16505550144"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[var(--color-gold-dark)] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Phone size={16} /> (650) 555-0144
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
