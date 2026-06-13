export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Amanda Reyes",
    role: "Event Planner, San Francisco",
    quote:
      "DRLUXCAR has handled transportation for three of our galas now. Every chauffeur arrives early, every car is spotless, and our clients always comment on how smooth the ride felt.",
    rating: 5,
  },
  {
    name: "Daniel Cho",
    role: "VP of Operations, Palo Alto",
    quote:
      "We moved our entire executive travel program to DRLUXCAR. The corporate billing is effortless and I've never had a late pickup — not once in over a year.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Travel Writer",
    quote:
      "The wine country tour was the highlight of our trip. Our chauffeur knew every back road in Napa and timed our tastings perfectly. Felt like traveling with a friend who happens to drive a Mercedes.",
    rating: 5,
  },
  {
    name: "Marcus Bell",
    role: "CEO, Series B Startup",
    quote:
      "Discreet, on time, and the Escalade is genuinely a great place to take calls between meetings. DRLUXCAR is now our default for anything client-facing.",
    rating: 5,
  },
];
