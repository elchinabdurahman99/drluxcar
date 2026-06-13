"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EyeOff, Gem, ShieldCheck, BadgeCheck, UserCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: EyeOff,
    title: "Discreet",
    description: "Privacy-trained chauffeurs who keep conversations confidential and your schedule off the radar.",
  },
  {
    icon: Gem,
    title: "Premium",
    description: "A meticulously maintained fleet, detailed before every single ride — inside and out.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable",
    description: "Real-time flight and traffic monitoring means we're early, even when plans change.",
  },
  {
    icon: BadgeCheck,
    title: "Professional",
    description: "Licensed, insured and trained in the etiquette of executive and formal-event travel.",
  },
  {
    icon: UserCheck,
    title: "Personal",
    description: "From preferred routes to favorite playlists, we remember the details that matter to you.",
  },
];

export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[var(--color-cream)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Why DRLUXCAR"
          title="Five Promises, Every Ride"
          description="These aren't just words on a page — they're the standard every chauffeur is trained to."
        />

        <div className="mt-14 flex flex-col gap-3 sm:gap-4 lg:flex-row lg:gap-4">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            const isActive = active === i;
            return (
              <motion.button
                key={pillar.title}
                onClick={() => setActive(i)}
                animate={{ flexGrow: isActive ? 3 : 1 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-300 sm:p-8 lg:basis-0 ${
                  isActive
                    ? "border-[var(--color-gold)] bg-white shadow-xl shadow-[var(--color-gold)]/10"
                    : "border-[var(--color-gold)]/15 bg-white/60 hover:bg-white"
                }`}
              >
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isActive ? "bg-[var(--color-gold)] text-white" : "bg-[var(--color-cream)] text-[var(--color-gold)]"
                  }`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
                  {pillar.title}
                </h3>
                <motion.p
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0.5, height: "auto" }}
                  className="text-sm leading-relaxed text-[var(--color-ink-soft)]"
                >
                  {pillar.description}
                </motion.p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
