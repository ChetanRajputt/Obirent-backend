import { model, Schema, Types } from "mongoose";
import type { CategoryIconKey } from "../types/product.types.js";

export interface CategoryRecord {
  slug: string;
  name: string;
  icon: CategoryIconKey;
  isPopular: boolean;
  sortOrder: number;
  parentId: Types.ObjectId | null;
}

const categorySchema = new Schema<CategoryRecord>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    icon: { type: String, required: true },
    isPopular: { type: Boolean, required: true, default: false },
    sortOrder: { type: Number, required: true },
    parentId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
  },
  { timestamps: true },
);

categorySchema.index({ parentId: 1, sortOrder: 1 });

export const CategoryModel = model<CategoryRecord>("Category", categorySchema);
