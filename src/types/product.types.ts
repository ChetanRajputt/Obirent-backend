import type { Types } from "mongoose";
import type { ICategory } from "../models/category.model.js";
import type { IProduct } from "../models/product.model.js";

export type ProductCategoryRef = Pick<ICategory, "name"> & { _id: Types.ObjectId };

// One product row as the list query returns it: plain object, category populated with its name only.
export type ProductListRow = Omit<IProduct, "categoryId"> & {
  _id: Types.ObjectId;
  categoryId: ProductCategoryRef | null;
  createdAt: Date;
};