import type { RentalPeriod } from "../lib/productCatalog.js";

export type CategoryIconKey =
  | "electronics"
  | "vehicles"
  | "furniture"
  | "cameras"
  | "tools"
  | "fashion"
  | "sports"
  | "events";

export interface ProductInput {
  title: string;
  description: string;
  categoryId: string;
  price: number;
  pricePeriod: RentalPeriod;
  securityDeposit: number | null;
  city: string;
  isAvailable: boolean;
  keepImages?: string[];
}

export interface ProductQuery {
  q?: string;
  category?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sort: "latest" | "price_asc" | "price_desc";
  page: number;
  limit: number;
}

export interface ProductSummary {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  period: RentalPeriod;
  city: string;
  categoryName: string;
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: string;
}

export interface ProductListResponse {
  items: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ProductDetail extends ProductSummary {
  categorySlug: string;
  description: string;
  images: string[];
  securityDeposit: number | null;
  owner: { id: string; name: string; memberSince: string };
}

export interface MyProduct extends ProductSummary {
  status: "published" | "hidden";
}
