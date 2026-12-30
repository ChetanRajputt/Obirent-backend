import type { CategoryIcon } from "../../models/category.model.js";

export interface SeedCategory {
  name: string;
  slug: string;
  icon: CategoryIcon;
  isPopular: boolean;
  children: Array<{ name: string; slug: string }>;
}

export const categorySeed: SeedCategory[] = [
  {
    name: "Electronics",
    slug: "electronics",
    icon: "electronics",
    isPopular: true,
    children: [
      { name: "Laptops", slug: "laptops" },
      { name: "Mobiles & Tablets", slug: "mobiles-tablets" },
      { name: "Audio & Speakers", slug: "audio-speakers" },
      { name: "Projectors", slug: "projectors" },
    ],
  },
  {
    name: "Vehicles",
    slug: "vehicles",
    icon: "vehicles",
    isPopular: true,
    children: [
      { name: "Cars", slug: "cars" },
      { name: "Bikes & Scooters", slug: "bikes-scooters" },
      { name: "Bicycles", slug: "bicycles" },
    ],
  },
  {
    name: "Furniture",
    slug: "furniture",
    icon: "furniture",
    isPopular: false,
    children: [
      { name: "Sofas & Chairs", slug: "sofas-chairs" },
      { name: "Tables", slug: "tables" },
      { name: "Beds & Mattresses", slug: "beds-mattresses" },
    ],
  },
  {
    name: "Cameras",
    slug: "cameras",
    icon: "cameras",
    isPopular: true,
    children: [
      { name: "Mirrorless & DSLR", slug: "mirrorless-dslr" },
      { name: "Drones", slug: "drones" },
      { name: "Lenses & Accessories", slug: "lenses-accessories" },
    ],
  },
  {
    name: "Tools",
    slug: "tools",
    icon: "tools",
    isPopular: true,
    children: [
      { name: "Power Tools", slug: "power-tools" },
      { name: "Hand Tools", slug: "hand-tools" },
      { name: "Garden Tools", slug: "garden-tools" },
    ],
  },
  {
    name: "Fashion",
    slug: "fashion",
    icon: "fashion",
    isPopular: false,
    children: [
      { name: "Wedding Wear", slug: "wedding-wear" },
      { name: "Party Wear", slug: "party-wear" },
      { name: "Fashion Accessories", slug: "fashion-accessories" },
    ],
  },
  {
    name: "Sports & Outdoor",
    slug: "sports",
    icon: "sports",
    isPopular: false,
    children: [
      { name: "Camping", slug: "camping" },
      { name: "Cycling Gear", slug: "cycling-gear" },
      { name: "Fitness", slug: "fitness" },
    ],
  },
  {
    name: "Events",
    slug: "events",
    icon: "events",
    isPopular: false,
    children: [
      { name: "Sound & Lighting", slug: "sound-lighting" },
      { name: "Tents & Decor", slug: "tents-decor" },
      { name: "Party Supplies", slug: "party-supplies" },
    ],
  },
];

