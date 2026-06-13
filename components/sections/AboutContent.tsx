import { ShieldCheck, Gem, HeartHandshake, BadgeCheck } from "lucide-react";
import ParallaxImage from "@/components/ui/ParallaxImage";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust First",
    description:
      "Every chauffeur is licensed, insured, background-checked and trained to the same exacting standard before they ever take the wheel.",
  },
  {
    icon: Gem,
    title: "Quiet Excellence",
    description:
      "We believe luxury is felt, not announced — in a spotless cabin, a smooth route and a driver who anticipates rather than asks.",
  },
  {
    icon: HeartHandshake,
    title: "Genuine Care",
    description:
      "From a child's car seat to a last-minute stop, we treat every request as a chance to make your day a little easier.",
  },
  {
    icon: BadgeCheck,
    title: "Consistent Standards",
    description:
      "Wherever you ride across the Bay Area, the same vetted vehicles and the same level of service follow you.",
  },
];

export default function AboutContent() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <AnimatedSection direction="left">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1760161339261-56487b766a17?w=1400&q=80"
              alt="Quilted black leather seat inside a DRLUXCAR vehicle"
              className="h-72 rounded-[2rem] sm:h-96 lg:h-[28rem]"
              strength={0.15}
            />
          </AnimatedSection>
          <AnimatedSection direction="right" className="flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
              How We Started
            </span>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              Built On A Simple Promise
            </h2>
            <div className="gold-divider" />
            <p className="text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
              DRLUXCAR was founded by a small team of Bay Area transportation professionals who
              believed the local livery experience could be warmer, calmer and more reliable —
              without losing an ounce of polish. We started with a single sedan and a handful of
              regular airport clients.
            </p>
            <p className="text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
              Today, our fleet covers the Peninsula, Silicon Valley, San Francisco and Wine
              Country, but the promise hasn&apos;t changed: arrive exactly on time, in a spotless
              vehicle, with a driver who treats your schedule as their own.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-[var(--color-cream)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="What We Stand For"
            title="The Values Behind Every Ride"
            description="These principles guide how we hire, train and operate — so every trip feels the same, no matter the occasion."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <AnimatedSection
                  key={value.title}
                  delay={Math.min(i * 0.08, 0.24)}
                  className="card-hover hairline flex flex-col gap-4 rounded-2xl bg-white p-6 sm:p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">
                    {value.description}
                  </p>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
