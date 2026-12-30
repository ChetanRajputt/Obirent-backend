import type { Types } from "mongoose";
import Category from "../models/category.model.js";

const categoryRepository = {
  findAll: () => Category.find().sort({ sortOrder: 1, name: 1 }).lean(),

  findBySlug: (slug: string) => Category.findOne({ slug }).lean(),

  findChildren: (parentId: Types.ObjectId) => Category.find({ parentId }).select("_id").lean(),
};

export default categoryRepository;