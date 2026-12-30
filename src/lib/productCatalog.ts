import type { CategoryIconKey } from "../types/product.types.js";

export const RENTAL_PERIODS = ["hour", "day", "week", "month"] as const;
export type RentalPeriod = (typeof RENTAL_PERIODS)[number];

export const PRODUCT_CATEGORIES: ReadonlyArray<{
  id: string;
  slug: string;
  name: string;
  icon: CategoryIconKey;
  isPopular: boolean;
}> = [
  { id: "electronics", slug: "electronics", name: "Electronics", icon: "electronics", isPopular: true },
  { id: "vehicles", slug: "vehicles", name: "Vehicles", icon: "vehicles", isPopular: true },
  { id: "furniture", slug: "furniture", name: "Furniture", icon: "furniture", isPopular: false },
  { id: "cameras", slug: "cameras", name: "Cameras", icon: "cameras", isPopular: true },
  { id: "tools", slug: "tools", name: "Tools", icon: "tools", isPopular: true },
  { id: "fashion", slug: "fashion", name: "Fashion", icon: "fashion", isPopular: false },
  { id: "sports", slug: "sports", name: "Sports & Outdoor", icon: "sports", isPopular: false },
  { id: "events", slug: "events", name: "Events", icon: "events", isPopular: false },
];

export const PRODUCT_CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi", "Bengaluru", "Pune"] as const;
