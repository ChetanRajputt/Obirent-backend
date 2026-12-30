import type { CategoryIconKey } from "../types/product.types.js";
import { CATEGORY_SEEDS } from "./categoryCatalog.js";

export const RENTAL_PERIODS = ["hour", "day", "week", "month"] as const;
export type RentalPeriod = (typeof RENTAL_PERIODS)[number];

export const PRODUCT_CATEGORIES: ReadonlyArray<{
  id: string;
  slug: string;
  name: string;
  icon: CategoryIconKey;
  isPopular: boolean;
}> = CATEGORY_SEEDS.map(({ slug, name, icon, isPopular }) => ({
  id: slug,
  slug,
  name,
  icon,
  isPopular,
}));

export const PRODUCT_CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi", "Bengaluru", "Pune"] as const;
