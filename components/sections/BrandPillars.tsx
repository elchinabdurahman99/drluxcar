import ParallaxImage from "@/components/ui/ParallaxImage";
import AnimatedSection from "@/components/ui/AnimatedSection";

const pillars = [
  {
    title: "Step Inside, Switch Off",
    description:
      "The moment the door closes, the outside world fades away. Sink into hand-stitched leather, set your own climate and lighting, and let the next hour become your own — whether that means catching up on calls or simply doing nothing at all.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80",
  },
  {
    title: "A Welcome Like No Other",
    description:
      "Your chauffeur is waiting before you arrive — door opened, luggage handled, name confirmed with a smile. It's a small ritual that sets the tone for everything that follows, every single time.",
    image: "https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?w=1400&q=80",
  },
  {
    title: "Quiet By Design",
    description:
      "Our vehicles are selected and maintained for one thing above all: a hushed, composed cabin. No rattles, no road noise competing with your conversation — just a calm, refined way to move through the city.",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1400&q=80",
  },
  {
    title: "Already There",
    description:
      "Punctuality isn't a promise we make lightly. With live traffic and flight monitoring built into every booking, your chauffeur is positioned and ready well before you need them — every time, without exception.",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1400&q=80",
  },
];

export default function BrandPillars() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 sm:px-8 lg:gap-28 lg:px-10">
        {pillars.map((pillar, i) => {
          const reversed = i % 2 === 1;
          return (
            <div
              key={pillar.title}
              className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                reversed ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <AnimatedSection direction={reversed ? "right" : "left"}>
                <ParallaxImage
                  src={pillar.image}
                  alt={pillar.title}
                  className="h-72 rounded-[2rem] sm:h-96 lg:h-[28rem]"
                  strength={0.15}
                />
              </AnimatedSection>
              <AnimatedSection direction={reversed ? "left" : "right"} className="flex flex-col gap-5">
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
                  0{i + 1}
                </span>
                <h3 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
                  {pillar.title}
                </h3>
                <div className="gold-divider" />
                <p className="max-w-md text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
                  {pillar.description}
                </p>
              </AnimatedSection>
            </div>
          );
        })}
      </div>
    </section>
  );
}
