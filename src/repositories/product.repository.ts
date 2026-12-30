import type { SortOrder, Types } from "mongoose";
import { ProductModel, type ProductDocument } from "../models/product.model.js";
import type { ProductQuery } from "../types/product.types.js";

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildFilter = (query: Partial<ProductQuery>) => {
  const filter: Record<string, unknown> = { status: "published" };
  if (query.category) filter.categoryId = query.category;
  if (query.city) filter.city = query.city;
  if (query.availableOnly) filter.isAvailable = true;
  if (query.minPrice !== undefined || query.maxPrice !== undefined) {
    filter.price = {
      ...(query.minPrice !== undefined ? { $gte: query.minPrice } : {}),
      ...(query.maxPrice !== undefined ? { $lte: query.maxPrice } : {}),
    };
  }
  if (query.q) {
    const search = new RegExp(escapeRegex(query.q), "i");
    filter.$or = [{ title: search }, { description: search }, { city: search }];
  }
  return filter;
};

const sortOrder = (sort: ProductQuery["sort"] = "latest"): Record<string, SortOrder> => {
  if (sort === "price_asc") return { price: 1, _id: 1 };
  if (sort === "price_desc") return { price: -1, _id: 1 };
  return { createdAt: -1, _id: -1 };
};

const findPublicPage = async (query: ProductQuery) => {
  const filter = buildFilter(query);
  const [items, total] = await Promise.all([
    ProductModel.find(filter)
      .sort(sortOrder(query.sort))
      .skip((query.page - 1) * query.limit)
      .limit(query.limit)
      .exec(),
    ProductModel.countDocuments(filter).exec(),
  ]);
  return { items, total };
};

const findFeatured = () => ProductModel.find({ status: "published", isFeatured: true }).sort({ createdAt: -1 }).limit(4).exec();
const findRecent = () => ProductModel.find({ status: "published" }).sort({ createdAt: -1 }).limit(4).exec();
const findOwnerProducts = (ownerId: Types.ObjectId, excludeId: Types.ObjectId) =>
  ProductModel.find({ status: "published", owner: ownerId, _id: { $ne: excludeId } }).sort({ createdAt: -1 }).limit(4).exec();
const findPublicById = (id: Types.ObjectId) => ProductModel.findOne({ _id: id, status: "published" }).exec();
const findOwnedById = (id: Types.ObjectId, ownerId: Types.ObjectId) => ProductModel.findOne({ _id: id, owner: ownerId }).exec();
const findByOwner = (ownerId: Types.ObjectId) => ProductModel.find({ owner: ownerId }).sort({ createdAt: -1 }).exec();
const create = (input: Record<string, unknown>) => ProductModel.create(input);
const updateOwned = (id: Types.ObjectId, ownerId: Types.ObjectId, update: Record<string, unknown>) =>
  ProductModel.findOneAndUpdate({ _id: id, owner: ownerId }, { $set: update }, { new: true, runValidators: true }).exec();
const deleteOwned = (id: Types.ObjectId, ownerId: Types.ObjectId) =>
  ProductModel.findOneAndDelete({ _id: id, owner: ownerId }).exec();
const countByCategory = (categoryId: string) => ProductModel.countDocuments({ categoryId, status: "published" }).exec();

export const productRepository = {
  findPublicPage,
  findFeatured,
  findRecent,
  findOwnerProducts,
  findPublicById,
  findOwnedById,
  findByOwner,
  create,
  updateOwned,
  deleteOwned,
  countByCategory,
};
