"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, CheckCircle2, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

const infoItems = [
  { icon: Phone, label: "Phone", value: "(650) 555-0144" },
  { icon: Mail, label: "Email", value: "rides@drluxcar.com" },
  { icon: MapPin, label: "Service Area", value: "San Francisco, Peninsula & Silicon Valley" },
  { icon: Clock, label: "Availability", value: "24/7 — book any time" },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Ready To Ride?"
          description="Share your trip details and our team will follow up with a free, no-obligation quote — usually within the hour."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-[2rem] bg-[var(--color-cream)] p-8 sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">Contact Information</h3>
              <div className="flex flex-col gap-6">
                {infoItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-gold)]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-soft)]">
                          {item.label}
                        </p>
                        <p className="font-display text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="lg:col-span-3">
            <div className="hairline rounded-[2rem] bg-white p-8 shadow-sm sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 text-center"
                >
                  <CheckCircle2 size={56} className="text-[var(--color-gold)]" />
                  <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">Thank you!</h3>
                  <p className="max-w-sm text-sm text-[var(--color-ink-soft)]">
                    Your request has been received. A member of our team will reach out shortly with your quote.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-[var(--color-ink)]">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        className="rounded-xl border border-[var(--color-gold)]/20 bg-white px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-gold)]"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm font-medium text-[var(--color-ink)]">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="(650) 555-0144"
                        className="rounded-xl border border-[var(--color-gold)]/20 bg-white px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-gold)]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-[var(--color-ink)]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@email.com"
                      className="rounded-xl border border-[var(--color-gold)]/20 bg-white px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-gold)]"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-[var(--color-ink)]">
                      Trip Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Pickup location, drop-off, date & time, number of passengers..."
                      className="resize-none rounded-xl border border-[var(--color-gold)]/20 bg-white px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-gold)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[var(--color-gold)]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-gold-dark)] hover:shadow-xl"
                  >
                    Send Request <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
