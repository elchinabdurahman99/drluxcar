import AnimatedSection from "./AnimatedSection";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <AnimatedSection className={`flex flex-col ${alignment} max-w-2xl gap-4`}>
      {eyebrow && (
        <span
          className={`text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase ${
            light ? "text-[var(--color-gold-light)]" : "text-[var(--color-gold)]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${
          light ? "text-white" : "text-[var(--color-ink)]"
        }`}
      >
        {title}
      </h2>
      <div className="gold-divider" />
      {description && (
        <p className={`text-base sm:text-lg leading-relaxed ${light ? "text-white/75" : "text-[var(--color-ink-soft)]"}`}>
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
