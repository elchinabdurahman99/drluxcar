import { faqs } from "@/lib/faq";
import AccordionItem from "@/components/ui/AccordionItem";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function FAQ() {
  return (
    <section className="bg-[var(--color-cream)] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know before booking your first ride with DRLUXCAR."
        />

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <AnimatedSection key={faq.question} delay={Math.min(i * 0.05, 0.3)}>
              <AccordionItem question={faq.question} answer={faq.answer} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
