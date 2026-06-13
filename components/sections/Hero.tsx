"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Star, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-white pb-16 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44">
      {/* Decorative gold blobs */}
      <div className="pointer-events-none absolute -left-32 -top-20 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-[var(--color-gold)]/10 blur-3xl sm:h-80 sm:w-80" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10">
        {/* Text */}
        <motion.div style={{ y: textY, opacity }} className="relative z-10 flex flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-cream)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]"
          >
            Bay Area &amp; Silicon Valley
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] text-[var(--color-ink)] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Arrive in
            <br />
            <span className="text-gradient-gold italic">Quiet Confidence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg"
          >
            DRLUXCAR delivers premium chauffeured transportation across San Francisco, the Peninsula
            and Silicon Valley — for executives, events, and everything in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button href="/contact">
              Get A Quote <ArrowRight size={16} />
            </Button>
            <Button href="/fleet" variant="secondary">
              Explore Our Fleet
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-2 grid grid-cols-3 gap-6 border-t border-[var(--color-gold)]/15 pt-6"
          >
            <div>
              <div className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter value={12} suffix="+" />
              </div>
              <p className="mt-1 text-xs text-[var(--color-ink-soft)] sm:text-sm">Years Experience</p>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter value={8500} suffix="+" />
              </div>
              <p className="mt-1 text-xs text-[var(--color-ink-soft)] sm:text-sm">Happy Clients</p>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter value={5} suffix=".0" />
              </div>
              <p className="mt-1 flex items-center gap-1 text-xs text-[var(--color-ink-soft)] sm:text-sm">
                <Star size={14} className="fill-[var(--color-gold)] text-[var(--color-gold)]" /> Average Rating
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Image */}
        <div className="relative">
          <div className="relative h-[340px] overflow-hidden rounded-[2rem] sm:h-[420px] lg:h-[540px]">
            <Image
              src="https://images.unsplash.com/photo-1563720223185-11003d516935?w=1600&q=80"
              alt="DRLUXCAR premium chauffeured SUV"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 via-transparent to-transparent" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute -left-4 bottom-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-black/10 sm:bottom-10 sm:-left-8 sm:p-5"
          >
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[var(--color-ink)] sm:text-base">Licensed &amp; Insured</p>
              <p className="text-xs text-[var(--color-ink-soft)]">Vetted professional chauffeurs</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
