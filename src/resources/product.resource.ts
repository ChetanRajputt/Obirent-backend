import { S3_PUBLIC_BASE_URL } from "../app.config.js";
import type { RentalPeriod } from "../models/product.model.js";
import type { ProductListRow } from "../types/product.types.js";

export interface ProductSummaryResource {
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

export interface ProductListResource {
  items: ProductSummaryResource[];
  total: number;
  page: number;
  pageSize: number;
}

// The database stores the S3 object key (for example "products/<ownerId>/<id>.jpg"). The browser needs the full URL.
// Full URLs (for example demo data) are kept as they are.
const toImageUrl = (key: string): string =>
  /^https?:\/\//.test(key) ? key : `${S3_PUBLIC_BASE_URL}/${key.replace(/^\/+/, "")}`;

const toProductSummary = (product: ProductListRow): ProductSummaryResource => ({
  id: product._id.toString(),
  title: product.title,
  imageUrl: toImageUrl(product.images[0] ?? ""),
  price: product.price,
  period: product.pricePeriod,
  city: product.city,
  categoryName: product.categoryId?.name ?? "Other",
  isFeatured: product.isFeatured,
  isAvailable: product.isAvailable,
  createdAt: product.createdAt.toISOString(),
});

const toProductList = (result: { items: ProductListRow[]; total: number; page: number; pageSize: number }): ProductListResource => ({
  items: result.items.map(toProductSummary),
  total: result.total,
  page: result.page,
  pageSize: result.pageSize,
});

const productResource = { toProductSummary, toProductList, toImageUrl };

export default productResource;