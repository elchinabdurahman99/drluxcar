export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    shortDescription:
      "Seamless meet-and-greet pickups and drop-offs at SFO, OAK and SJC — flight tracked, every time.",
    description:
      "Touch down and step straight into comfort. Our chauffeurs track your flight in real time, adjust for delays automatically, and are waiting curbside or at arrivals with a personalized greeting. No surge pricing, no waiting in line — just a calm, polished start or end to your journey across San Francisco, Oakland and San Jose airports.",
    icon: "Plane",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80",
    highlights: [
      "Live flight tracking & free wait time",
      "Meet-and-greet at SFO, OAK & SJC",
      "Complimentary bottled water & Wi-Fi",
      "Door-to-door luggage assistance",
    ],
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    shortDescription:
      "Reliable, discreet transportation for executives, teams and roadshows across the Bay Area.",
    description:
      "First impressions matter. DRLUXCAR partners with companies across Silicon Valley to provide punctual, professional transportation for executives, visiting clients and travel programs. From single rides to recurring monthly accounts, our dispatch team keeps your people moving with white-glove reliability.",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80",
    highlights: [
      "Dedicated corporate accounts & invoicing",
      "On-time guarantee with backup vehicles",
      "Quiet, mobile-office ready interiors",
      "NDA-trained, discreet chauffeurs",
    ],
  },
  {
    slug: "sports-concert-events",
    title: "Sports & Concert Events",
    shortDescription:
      "Skip the parking chaos for games and shows at Levi's Stadium, Chase Center and the SAP Center.",
    description:
      "Let the night start the moment you step into the car. We handle the traffic, the parking and the post-event gridlock so your group can focus on the experience. Pre-arranged pickup zones and flexible return times make event nights effortless from first pitch to final encore.",
    icon: "Trophy",
    image: "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=1600&q=80",
    highlights: [
      "Pre-arranged drop-off & pickup zones",
      "Group vehicles for up to 14 guests",
      "Flexible return windows",
      "On-board refreshments available",
    ],
  },
  {
    slug: "weddings-galas",
    title: "Weddings & Galas",
    shortDescription:
      "Elegant, immaculately presented vehicles for your most important celebrations.",
    description:
      "Your big day deserves a ride that matches the occasion. Our fleet is detailed to perfection, and our chauffeurs are trained in the etiquette of formal events — from coordinating with planners and photographers to multi-stop itineraries for wedding parties and family.",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80",
    highlights: [
      "Immaculately detailed vehicles",
      "Coordination with planners & venues",
      "Red-carpet door service",
      "Multi-vehicle convoys for wedding parties",
    ],
  },
  {
    slug: "hourly-full-day-hire",
    title: "Hourly & Full-Day Hire",
    shortDescription:
      "Keep a chauffeur and vehicle on call for as long as your day requires.",
    description:
      "Some days call for total flexibility. Reserve your chauffeur by the hour or for the full day — perfect for multi-stop meetings, shopping trips, family visits or simply having a driver on standby. Your itinerary can change on the fly; ours moves with you.",
    icon: "Clock",
    image: "https://images.unsplash.com/photo-1749967964927-7a8bfed33df1?w=1600&q=80",
    highlights: [
      "Flexible, on-demand itinerary changes",
      "No mileage surprises within your block",
      "Ideal for multi-stop days",
      "Minimum 2-hour bookings",
    ],
  },
  {
    slug: "silicon-valley-tours",
    title: "Silicon Valley Tours",
    shortDescription:
      "Curated routes past the campuses and landmarks of the world's tech capital.",
    description:
      "Show visiting clients, recruits or investors the heart of innovation. Our Silicon Valley routes pass iconic tech campuses, venture corridors and Stanford, paired with knowledgeable chauffeurs and a comfortable cabin for calls or conversation between stops.",
    icon: "Cpu",
    image: "https://images.unsplash.com/photo-1512555441-ec2e6a8b1837?w=1600&q=80",
    highlights: [
      "Custom routes past major tech campuses",
      "Wi-Fi enabled mobile workspace",
      "Flexible half-day & full-day options",
      "Bilingual chauffeurs available",
    ],
  },
  {
    slug: "private-rides",
    title: "Private Rides",
    shortDescription:
      "On-demand point-to-point rides around the city, on your schedule, in total privacy.",
    description:
      "For evenings out, client dinners or simply avoiding rideshare uncertainty, DRLUXCAR offers private, pre-booked rides with a vetted chauffeur and a spotless vehicle — no surge pricing, no surprises, just a quiet ride exactly when you need it.",
    icon: "Car",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80",
    highlights: [
      "Fixed, transparent pricing",
      "Vetted, professionally trained chauffeurs",
      "Privacy-first — no shared rides",
      "Available 24/7 by reservation",
    ],
  },
  {
    slug: "point-to-point-transfers",
    title: "Point-to-Point Transfers",
    shortDescription:
      "Direct city-to-city transfers across the Bay Area with guaranteed pickup windows.",
    description:
      "Whether it's San Francisco to San Jose or Palo Alto to the East Bay, our point-to-point service gets you there directly and on time, with a guaranteed pickup window and a chauffeur who knows the fastest routes through Bay Area traffic.",
    icon: "MapPinned",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80",
    highlights: [
      "Guaranteed pickup windows",
      "Real-time traffic-aware routing",
      "Fixed, all-inclusive rates",
      "Available across the entire Bay Area",
    ],
  },
  {
    slug: "long-distance-travel",
    title: "Long Distance Travel",
    shortDescription:
      "Comfortable, chauffeured travel beyond the Bay Area — Sacramento, Monterey, Lake Tahoe and beyond.",
    description:
      "Trade the stress of long drives for a quiet, spacious cabin. Our long-distance service is built for comfort over miles — recline, work or rest while your chauffeur handles the route, rest stops and timing for trips throughout Northern California.",
    icon: "Map",
    image: "https://images.unsplash.com/photo-1647285471436-9d1b1e9d6e47?w=1600&q=80",
    highlights: [
      "Statewide Northern California coverage",
      "Scheduled rest stops on request",
      "Spacious, reclining premium seating",
      "One-way & round-trip options",
    ],
  },
  {
    slug: "wine-country-tours",
    title: "Wine Country Tours",
    shortDescription:
      "Private chauffeured days through Napa and Sonoma — taste freely, travel safely.",
    description:
      "Leave the driving to us and savor every pour. We design private wine country itineraries around your preferred wineries and pace, with a chauffeur who handles reservations, timing and the drive home — so the only thing you need to plan is which glass to order next.",
    icon: "GlassWater",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1600&q=80",
    highlights: [
      "Custom Napa & Sonoma itineraries",
      "Winery reservation assistance",
      "Full-day comfort with ample storage",
      "Safe ride home, every time",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
