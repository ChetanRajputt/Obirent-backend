import type { CategoryIconKey } from "../types/product.types.js";

export interface CategorySeed {
  slug: string;
  name: string;
  icon: CategoryIconKey;
  isPopular: boolean;
  children: Array<{ slug: string; name: string }>;
}

export const CATEGORY_SEEDS: readonly CategorySeed[] = [
  {
    slug: "electronics",
    name: "Electronics",
    icon: "electronics",
    isPopular: true,
    children: [
      { slug: "laptops", name: "Laptops" },
      { slug: "mobiles-tablets", name: "Mobiles & Tablets" },
      { slug: "audio-speakers", name: "Audio & Speakers" },
      { slug: "projectors", name: "Projectors" },
    ],
  },
  {
    slug: "vehicles",
    name: "Vehicles",
    icon: "vehicles",
    isPopular: true,
    children: [
      { slug: "cars", name: "Cars" },
      { slug: "bikes-scooters", name: "Bikes & Scooters" },
      { slug: "bicycles", name: "Bicycles" },
    ],
  },
  {
    slug: "furniture",
    name: "Furniture",
    icon: "furniture",
    isPopular: false,
    children: [
      { slug: "sofas-chairs", name: "Sofas & Chairs" },
      { slug: "tables", name: "Tables" },
      { slug: "beds-mattresses", name: "Beds & Mattresses" },
    ],
  },
  {
    slug: "cameras",
    name: "Cameras",
    icon: "cameras",
    isPopular: true,
    children: [
      { slug: "mirrorless-dslr", name: "Mirrorless & DSLR" },
      { slug: "drones", name: "Drones" },
      { slug: "lenses-accessories", name: "Lenses & Accessories" },
    ],
  },
  {
    slug: "tools",
    name: "Tools",
    icon: "tools",
    isPopular: true,
    children: [
      { slug: "power-tools", name: "Power Tools" },
      { slug: "hand-tools", name: "Hand Tools" },
      { slug: "garden-tools", name: "Garden Tools" },
    ],
  },
  {
    slug: "fashion",
    name: "Fashion",
    icon: "fashion",
    isPopular: false,
    children: [
      { slug: "wedding-wear", name: "Wedding Wear" },
      { slug: "party-wear", name: "Party Wear" },
      { slug: "fashion-accessories", name: "Fashion Accessories" },
    ],
  },
  {
    slug: "sports",
    name: "Sports & Outdoor",
    icon: "sports",
    isPopular: false,
    children: [
      { slug: "camping", name: "Camping" },
      { slug: "cycling-gear", name: "Cycling Gear" },
      { slug: "fitness", name: "Fitness" },
    ],
  },
  {
    slug: "events",
    name: "Events",
    icon: "events",
    isPopular: false,
    children: [
      { slug: "sound-lighting", name: "Sound & Lighting" },
      { slug: "tents-decor", name: "Tents & Decor" },
      { slug: "party-supplies", name: "Party Supplies" },
    ],
  },
];
