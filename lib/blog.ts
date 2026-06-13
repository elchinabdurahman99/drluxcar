export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  date: string;
  category: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "first-time-guide-airport-chauffeur",
    title: "A First-Timer's Guide to Booking an Airport Chauffeur",
    excerpt:
      "Never used a chauffeur service before? Here's exactly what to expect, from booking to curbside pickup.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1400&q=80",
    date: "May 12, 2026",
    category: "Travel Tips",
    content: [
      "Booking a chauffeured ride for the first time can feel unnecessary — until you experience how much smoother travel becomes. Here's what a typical airport transfer with DRLUXCAR looks like, start to finish.",
      "Once you book online or by phone, you'll receive a confirmation with your chauffeur's details a day before your trip. On travel day, our team tracks your flight automatically — so even if you land early or late, your chauffeur adjusts without you lifting a finger.",
      "At arrivals, your chauffeur will be holding a name sign near baggage claim, ready to help with luggage and walk you straight to a waiting vehicle. No app summoning, no surge pricing, no circling the terminal.",
      "For departures, build in a little extra buffer — your chauffeur will track traffic conditions and suggest the optimal pickup time when you book.",
    ],
  },
  {
    slug: "wine-country-day-trip-itinerary",
    title: "How to Plan the Perfect Napa Day Trip (Without Driving)",
    excerpt:
      "Three wineries, one relaxed pace, zero designated drivers. Here's how we structure a full day in wine country.",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1400&q=80",
    date: "April 28, 2026",
    category: "Wine Country",
    content: [
      "The best wine country days have one thing in common: nobody's worrying about the drive home. A private chauffeured itinerary lets your group focus entirely on the experience.",
      "We typically recommend three stops — a larger estate for your first tasting, a smaller family-run winery for a more intimate pour, and a relaxed lunch spot in between. Your chauffeur handles timing between reservations so you're never rushed.",
      "Most full-day tours run 6-7 hours door to door, with plenty of room in the Escalade or Navigator L for cases of wine you might bring home.",
      "Ready to plan yours? Reach out and we'll help build an itinerary around the wineries you've been wanting to visit.",
    ],
  },
  {
    slug: "corporate-travel-program-checklist",
    title: "Setting Up a Corporate Travel Program: A Quick Checklist",
    excerpt:
      "Moving your team's ground transportation to a dedicated account? Here's what to look for in a provider.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1400&q=80",
    date: "April 9, 2026",
    category: "Corporate",
    content: [
      "If your team is still expensing individual rideshare trips, a dedicated corporate transportation account can save time, money and headaches. Here's what to evaluate.",
      "Reliability first: ask about on-time guarantees and what happens if a vehicle has an issue. A good provider has backup vehicles ready, not just a promise.",
      "Billing simplicity: monthly consolidated invoicing beats reconciling dozens of individual receipts. Make sure reporting can be broken down by department or traveler if needed.",
      "Consistency of experience: the same standard of vehicle, chauffeur professionalism and discretion should apply whether it's an airport run or a client dinner. DRLUXCAR's corporate accounts are built around exactly this.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
