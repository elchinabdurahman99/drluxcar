import ParallaxImage from "@/components/ui/ParallaxImage";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="bg-[var(--color-cream)] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <AnimatedSection direction="left">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1607642857266-88f5f03e66c6?w=1400&q=80"
            alt="DRLUXCAR chauffeur team"
            className="h-72 rounded-[2rem] sm:h-96 lg:h-[28rem]"
            strength={0.15}
          />
        </AnimatedSection>
        <AnimatedSection direction="right" className="flex flex-col gap-5">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Our Story
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            More Than a Decade of Bay Area Hospitality
          </h2>
          <div className="gold-divider" />
          <p className="max-w-md text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            DRLUXCAR began with a simple idea: chauffeured travel should feel personal, not
            transactional. Over 12 years and thousands of rides later, that idea still drives every
            booking — from a quick airport run to a full day through wine country.
          </p>
          <Button href="/about" className="w-fit">
            Read Our Story <ArrowRight size={16} />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
