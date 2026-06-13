export type Vehicle = {
  slug: string;
  name: string;
  category: string;
  passengers: number;
  luggage: number;
  description: string;
  image: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "cadillac-escalade",
    name: "Cadillac Escalade",
    category: "Full-Size Luxury SUV",
    passengers: 6,
    luggage: 5,
    description:
      "Commanding presence with a hushed, leather-appointed cabin — the signature choice for executive travel and airport transfers.",
    image: "https://images.unsplash.com/photo-1767749995450-7b63ab7cd4fd?w=1600&q=80",
  },
  {
    slug: "lincoln-navigator-l",
    name: "Lincoln Navigator L",
    category: "Extended Luxury SUV",
    passengers: 6,
    luggage: 6,
    description:
      "Extra legroom and cargo space for groups and families, wrapped in Lincoln's signature quiet luxury.",
    image: "https://images.unsplash.com/photo-1758223725140-3855ec687a16?w=1600&q=80",
  },
  {
    slug: "mercedes-s-class",
    name: "Mercedes-Benz S-Class",
    category: "Executive Sedan",
    passengers: 3,
    luggage: 3,
    description:
      "The benchmark for chauffeured sedans — serene, understated and ideal for individual executive transfers.",
    image: "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1600&q=80",
  },
  {
    slug: "executive-sprinter",
    name: "Executive Sprinter Van",
    category: "Premium Group Van",
    passengers: 11,
    luggage: 10,
    description:
      "Conference-style seating and generous storage for larger groups, roadshows and airport runs.",
    image: "https://images.unsplash.com/photo-1535655685871-dc8158ff167e?w=1600&q=80",
  },
];
