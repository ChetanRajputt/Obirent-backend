import { model, Schema, type HydratedDocument, Types } from "mongoose";
import { PRODUCT_CITIES, RENTAL_PERIODS } from "../lib/productCatalog.js";
import type { RentalPeriod } from "../lib/productCatalog.js";

export interface ProductRecord {
  title: string;
  description: string;
  categoryId: string;
  price: number;
  pricePeriod: RentalPeriod;
  securityDeposit: number | null;
  city: string;
  isAvailable: boolean;
  isFeatured: boolean;
  images: string[];
  owner: Types.ObjectId;
  status: "published" | "hidden";
  createdAt?: Date;
}

export type ProductDocument = HydratedDocument<ProductRecord>;

const productSchema = new Schema<ProductRecord>(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
    description: { type: String, required: true, trim: true, minlength: 20, maxlength: 2000 },
    categoryId: { type: String, required: true, enum: ["electronics", "vehicles", "furniture", "cameras", "tools", "fashion", "sports", "events"] },
    price: { type: Number, required: true, min: 0.01 },
    pricePeriod: { type: String, required: true, enum: RENTAL_PERIODS },
    securityDeposit: { type: Number, default: null, min: 0 },
    city: { type: String, required: true, enum: PRODUCT_CITIES },
    isAvailable: { type: Boolean, required: true, default: true },
    isFeatured: { type: Boolean, required: true, default: false },
    images: { type: [String], required: true, validate: [(images: string[]) => images.length > 0 && images.length <= 5, "A listing must have 1 to 5 images"] },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["published", "hidden"], required: true, default: "published" },
  },
  { timestamps: true },
);

productSchema.index({ status: 1, createdAt: -1 });
productSchema.index({ status: 1, categoryId: 1, city: 1, price: 1 });
productSchema.index({ title: "text", description: "text" });

export const ProductModel = model<ProductRecord>("Product", productSchema);
