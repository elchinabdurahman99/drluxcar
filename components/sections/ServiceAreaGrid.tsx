import { Plane } from "lucide-react";
import ParallaxImage from "@/components/ui/ParallaxImage";
import AnimatedSection from "@/components/ui/AnimatedSection";

const regions = [
  {
    name: "San Francisco & The Peninsula",
    cities: ["San Francisco", "Daly City", "South San Francisco", "San Mateo", "Redwood City", "Palo Alto"],
    image: "https://images.unsplash.com/photo-1521464302861-ce943915d1c3?w=1400&q=80",
  },
  {
    name: "Silicon Valley & South Bay",
    cities: ["Mountain View", "Sunnyvale", "Santa Clara", "San Jose", "Cupertino", "Los Gatos"],
    image: "https://images.unsplash.com/photo-1605216565436-b3fb0d96bb52?w=1400&q=80",
  },
  {
    name: "Napa & Sonoma Wine Country",
    cities: ["Napa", "Yountville", "St. Helena", "Sonoma", "Healdsburg", "Calistoga"],
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1400&q=80",
  },
  {
    name: "East Bay & Beyond",
    cities: ["Oakland", "Berkeley", "Walnut Creek", "Sacramento", "Monterey", "Lake Tahoe"],
    image: "https://images.unsplash.com/photo-1669680239057-161ebfda2254?w=1400&q=80",
  },
];

const airports = ["San Francisco International (SFO)", "Oakland International (OAK)", "San Jose Mineta International (SJC)"];

export default function ServiceAreaGrid() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {regions.map((region) => (
              <AnimatedSection key={region.name} className="hairline group overflow-hidden rounded-[2rem] bg-white">
                <ParallaxImage src={region.image} alt={region.name} className="h-56 sm:h-64" strength={0.12} />
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
                    {region.name}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {region.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full bg-[var(--color-cream)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-soft)]"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-cream)] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <AnimatedSection className="flex flex-col items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
              Airport Coverage
            </span>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
              All Three Bay Area Airports
            </h2>
            <div className="gold-divider" />
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {airports.map((airport) => (
              <AnimatedSection
                key={airport}
                className="hairline flex flex-col items-center gap-3 rounded-2xl bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                  <Plane size={22} />
                </div>
                <p className="font-display text-base font-semibold text-[var(--color-ink)]">{airport}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
