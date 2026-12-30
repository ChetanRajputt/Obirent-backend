import { Schema, type Types, model } from "mongoose";
import { MAX_PRODUCT_IMAGES, PRODUCT_STATUSES, RENTAL_PERIODS } from "../lib/constants.js";

export type RentalPeriod = (typeof RENTAL_PERIODS)[number];
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export interface IProduct {
  ownerId: Types.ObjectId;
  categoryId: Types.ObjectId;
  title: string;
  description: string;
  price: number;
  pricePeriod: RentalPeriod;
  securityDeposit: number | null;
  city: string;
  images: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  status: ProductStatus;
}

const productSchema = new Schema<IProduct>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: [true, "Owner is required"] },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: [true, "Category is required"] },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [120, "Title must be at most 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [20, "Description must be at least 20 characters"],
      maxlength: [2000, "Description must be at most 2000 characters"],
    },
    price: { type: Number, required: [true, "Price is required"], min: [0.01, "Price must be greater than 0"] },
    pricePeriod: { type: String, enum: RENTAL_PERIODS, required: [true, "Rental period is required"] },
    securityDeposit: { type: Number, min: [0, "Security deposit cannot be negative"], default: null },
    city: { type: String, required: [true, "City is required"], trim: true },
    images: {
      type: [String],
      validate: {
        validator: (value: string[]) => value.length >= 1 && value.length <= MAX_PRODUCT_IMAGES,
        message: `A product needs between 1 and ${MAX_PRODUCT_IMAGES} images`,
      },
    },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    status: { type: String, enum: PRODUCT_STATUSES, default: "published" },
  },
  { timestamps: true },
);

productSchema.index({ status: 1, createdAt: -1 });
productSchema.index({ categoryId: 1, createdAt: -1 });
productSchema.index({ city: 1, createdAt: -1 });
productSchema.index({ ownerId: 1, createdAt: -1 });

const Product = model<IProduct>("Product", productSchema);

export default Product;