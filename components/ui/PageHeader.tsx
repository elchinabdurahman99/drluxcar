import AnimatedSection from "./AnimatedSection";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-cream)] pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[var(--color-gold)]/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <AnimatedSection className="flex flex-col items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
            {eyebrow}
          </span>
          <h1 className="font-display text-4xl font-semibold leading-tight text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="gold-divider" />
          {description && (
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
              {description}
            </p>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
