import type { SortOrder, Types } from "mongoose";
import { UserModel } from "../models/user.model.js";
import { ProductModel, type ProductDocument } from "../models/product.model.js";
import { userSubscriptionRepository } from "./userSubscription.repository.js";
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

const findEligibleOwnerIds = async () => {
  const [blockedOwnerIds, subscribedOwnerIds] = await Promise.all([
    UserModel.find({ isBlocked: true }).distinct("_id").exec(),
    userSubscriptionRepository.findActiveUserIds(new Date()),
  ]);
  const blockedIds = new Set(blockedOwnerIds.map((id) => id.toString()));
  return subscribedOwnerIds.filter((id) => !blockedIds.has(id.toString()));
};

const findPublicPage = async (query: ProductQuery) => {
  const filter = { ...buildFilter(query), owner: { $in: await findEligibleOwnerIds() } };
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

const eligibleOwnerFilter = async () => ({
  owner: { $in: await findEligibleOwnerIds() },
});
const findFeatured = async () =>
  ProductModel.find({ status: "published", isFeatured: true, ...(await eligibleOwnerFilter()) })
    .sort({ createdAt: -1 })
    .limit(4)
    .exec();
const findRecent = async () =>
  ProductModel.find({ status: "published", ...(await eligibleOwnerFilter()) }).sort({ createdAt: -1 }).limit(4).exec();
const findOwnerProducts = async (ownerId: Types.ObjectId, excludeId: Types.ObjectId) => {
  const eligibleOwnerIds = await findEligibleOwnerIds();
  if (!eligibleOwnerIds.some((eligibleOwnerId) => eligibleOwnerId.equals(ownerId))) return [];
  return ProductModel.find({ status: "published", owner: ownerId, _id: { $ne: excludeId } })
    .sort({ createdAt: -1 })
    .limit(4)
    .exec();
};
const findPublicById = async (id: Types.ObjectId) =>
  ProductModel.findOne({ _id: id, status: "published", ...(await eligibleOwnerFilter()) }).exec();
const findOwnedById = (id: Types.ObjectId, ownerId: Types.ObjectId) => ProductModel.findOne({ _id: id, owner: ownerId }).exec();
const findByOwner = (ownerId: Types.ObjectId) => ProductModel.find({ owner: ownerId }).sort({ createdAt: -1 }).exec();
const countPublishedByOwner = (ownerId: Types.ObjectId) => ProductModel.countDocuments({ owner: ownerId, status: "published" }).exec();
const create = (input: Record<string, unknown>) => ProductModel.create(input);
const updateOwned = (id: Types.ObjectId, ownerId: Types.ObjectId, update: Record<string, unknown>) =>
  ProductModel.findOneAndUpdate({ _id: id, owner: ownerId }, { $set: update }, { new: true, runValidators: true }).exec();
const deleteOwned = (id: Types.ObjectId, ownerId: Types.ObjectId) =>
  ProductModel.findOneAndDelete({ _id: id, owner: ownerId }).exec();
export const productRepository = {
  findPublicPage,
  findFeatured,
  findRecent,
  findOwnerProducts,
  findPublicById,
  findOwnedById,
  findByOwner,
  countPublishedByOwner,
  create,
  updateOwned,
  deleteOwned,
};
