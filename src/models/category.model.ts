import { Schema, type Types, model } from "mongoose";
import { CATEGORY_ICONS } from "../lib/constants.js";

export type CategoryIcon = (typeof CATEGORY_ICONS)[number];

export interface ICategory {
  name: string;
  slug: string;
  icon: CategoryIcon;
  isPopular: boolean;
  sortOrder: number;
  parentId: Types.ObjectId | null;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    slug: { type: String, required: [true, "Slug is required"], unique: true, lowercase: true, trim: true },
    icon: { type: String, enum: CATEGORY_ICONS, required: [true, "Icon is required"] },
    isPopular: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
    parentId: { type: Schema.Types.ObjectId, ref: "Category", default: null, index: true },
  },
  { timestamps: true },
);

const Category = model<ICategory>("Category", categorySchema);

export default Category;