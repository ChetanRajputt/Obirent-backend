import type { Types } from "mongoose";
import type { ICategory } from "../models/category.model.js";

type CategorySource = Pick<ICategory, "name" | "slug" | "icon" | "isPopular"> & { _id: Types.ObjectId };

interface CategoryNode {
  category: CategorySource;
  children: CategorySource[];
}

export interface CategoryResource {
  id: string;
  slug: string;
  name: string;
  icon: ICategory["icon"];
  isPopular: boolean;
  children: Array<{ id: string; slug: string; name: string }>;
}

const toCategory = ({ category, children }: CategoryNode): CategoryResource => ({
  id: category._id.toString(),
  slug: category.slug,
  name: category.name,
  icon: category.icon,
  isPopular: category.isPopular,
  children: children.map((child) => ({ id: child._id.toString(), slug: child.slug, name: child.name })),
});

const toCategoryList = (nodes: CategoryNode[]): CategoryResource[] => nodes.map(toCategory);

const categoryResource = { toCategory, toCategoryList };

export default categoryResource;