import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/lib/blog";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTA from "@/components/sections/CTA";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | DRLUXCAR Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-cream)] pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-gold-dark)] transition-colors hover:text-[var(--color-gold)]"
          >
            <ArrowLeft size={16} /> All Articles
          </Link>
          <AnimatedSection className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
              {post.category} &middot; {post.date}
            </span>
            <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <AnimatedSection className="relative mb-10 h-64 overflow-hidden rounded-[2rem] sm:h-96">
            <Image src={post.image} alt={post.title} fill sizes="100vw" className="object-cover" priority />
          </AnimatedSection>

          <div className="flex flex-col gap-6">
            {post.content.map((paragraph, i) => (
              <AnimatedSection key={i} delay={Math.min(i * 0.05, 0.2)}>
                <p className="text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">{paragraph}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
