import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { services, getServiceBySlug } from "@/lib/services";
import { iconMap } from "@/components/ui/icon-map";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import RelatedServices from "@/components/sections/RelatedServices";
import CTA from "@/components/sections/CTA";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} | DRLUXCAR`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-cream)] pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/services"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-gold-dark)] transition-colors hover:text-[var(--color-gold)]"
          >
            <ArrowLeft size={16} /> All Services
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection direction="left" className="flex flex-col gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                {Icon && <Icon size={28} strokeWidth={1.75} />}
              </div>
              <h1 className="font-display text-4xl font-semibold leading-tight text-[var(--color-ink)] sm:text-5xl">
                {service.title}
              </h1>
              <div className="gold-divider" />
              <p className="max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
                {service.description}
              </p>
              <Button href="/contact" className="w-fit">
                Get A Quote <ArrowRight size={16} />
              </Button>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative h-72 overflow-hidden rounded-[2rem] sm:h-96 lg:h-[28rem]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <AnimatedSection className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
              What&apos;s Included
            </span>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
              The {service.title} Experience
            </h2>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.highlights.map((highlight) => (
              <AnimatedSection
                key={highlight}
                className="hairline flex items-start gap-3 rounded-2xl bg-[var(--color-cream)] p-5"
              >
                <CheckCircle2 size={22} className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]" />
                <span className="text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">{highlight}</span>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-cream)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <AnimatedSection className="flex flex-col items-center gap-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
              Explore More
            </span>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
              Other Ways To Ride
            </h2>
          </AnimatedSection>

          <RelatedServices services={related} />
        </div>
      </section>

      <CTA />
    </>
  );
}
