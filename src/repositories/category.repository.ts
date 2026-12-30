import { CategoryModel } from "../models/category.model.js";

const findAll = () => CategoryModel.find().sort({ sortOrder: 1, _id: 1 }).exec();

export const categoryRepository = { findAll };
