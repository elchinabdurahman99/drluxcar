"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Fleet" },
  { href: "/service-area", label: "Service Area" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-sm backdrop-blur-md" : "bg-white/30 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-wide text-[var(--color-ink)]">
            DR<span className="text-[var(--color-gold)]">LUX</span>CAR
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-[var(--color-gold)] ${
                pathname === link.href ? "text-[var(--color-gold-dark)]" : "text-[var(--color-ink)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+16505550144"
            className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-gold)]"
          >
            <Phone size={16} className="text-[var(--color-gold)]" />
            (650) 555-0144
          </a>
          <Button href="/contact" className="!px-6 !py-2.5 text-xs">
            Get A Quote
          </Button>
        </div>

        <button
          className="cursor-pointer rounded-full p-2 text-[var(--color-ink)] lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[var(--color-gold)]/15 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-[var(--color-cream)] text-[var(--color-gold-dark)]"
                      : "text-[var(--color-ink)] hover:bg-[var(--color-cream)]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+16505550144"
                className="flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[var(--color-ink)]"
              >
                <Phone size={16} className="text-[var(--color-gold)]" />
                (650) 555-0144
              </a>
              <Button href="/contact" className="mt-2 w-full">
                Get A Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
