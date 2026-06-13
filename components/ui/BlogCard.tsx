"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { staggerItem } from "./AnimatedSection";
import type { BlogPost } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.div variants={staggerItem}>
      <Link
        href={`/blog/${post.slug}`}
        className="card-hover hairline group flex h-full flex-col overflow-hidden rounded-2xl bg-white"
      >
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold-dark)] backdrop-blur">
            {post.category}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-ink-soft)]">
            {post.date}
          </span>
          <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">{post.title}</h3>
          <p className="flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">{post.excerpt}</p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold-dark)]">
            Read Article
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
