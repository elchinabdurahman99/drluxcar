import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";
import { services } from "@/lib/services";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/service-area", label: "Service Area" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[var(--color-gold)] bg-[var(--color-cream)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <span className="font-display text-2xl font-bold tracking-wide text-[var(--color-ink)]">
              DR<span className="text-[var(--color-gold)]">LUX</span>CAR
            </span>
            <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">
              Premium chauffeured transportation across the San Francisco Bay Area &amp; Silicon Valley.
              Discreet, reliable and unmistakably elegant — every ride.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-gold)] transition-colors duration-300 hover:bg-[var(--color-gold)] hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-[var(--color-ink)]">Quick Links</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-gold-dark)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-[var(--color-ink)]">Services</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-gold-dark)]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-[var(--color-ink)]">Get In Touch</h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)]">
                <Phone size={18} className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]" />
                <a href="tel:+16505550144" className="transition-colors hover:text-[var(--color-gold-dark)]">
                  (650) 555-0144
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)]">
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]" />
                <a href="mailto:rides@drluxcar.com" className="transition-colors hover:text-[var(--color-gold-dark)]">
                  rides@drluxcar.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)]">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]" />
                <span>Serving San Francisco, the Peninsula &amp; Silicon Valley — available 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-gold)]/20 pt-8 text-xs text-[var(--color-ink-soft)] sm:flex-row">
          <p>© {new Date().getFullYear()} DRLUXCAR. All rights reserved.</p>
          <p>Crafted with care for an exceptional ride, every time.</p>
        </div>
      </div>
    </footer>
  );
}
