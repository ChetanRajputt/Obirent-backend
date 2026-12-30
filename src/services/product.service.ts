import mongoose from "mongoose";
import { PRODUCT_CATEGORIES } from "../lib/productCatalog.js";
import { productRepository } from "../repositories/product.repository.js";
import { authRepository } from "../repositories/auth.repository.js";
import { userSubscriptionService } from "./userSubscription.service.js";
import type { ProductDocument } from "../models/product.model.js";
import { ApiError } from "../utils/apiError.js";
import { removeProductImages, storeProductImages } from "../helpers/productImage.helper.js";
import type { ProductDetail, ProductInput, ProductListResponse, ProductQuery, ProductSummary } from "../types/product.types.js";

const categoryById = new Map(PRODUCT_CATEGORIES.map((category) => [category.id, category]));

const toSummary = (product: ProductDocument): ProductSummary => ({
  id: product._id.toString(),
  title: product.title,
  imageUrl: product.images[0] ?? "",
  price: product.price,
  period: product.pricePeriod,
  city: product.city,
  categoryName: categoryById.get(product.categoryId)?.name ?? "Other",
  isFeatured: product.isFeatured,
  isAvailable: product.isAvailable,
  createdAt: product.createdAt?.toISOString() ?? new Date().toISOString(),
});

const toDetail = async (product: ProductDocument): Promise<ProductDetail> => {
  const [ownerId, category] = [product.owner, categoryById.get(product.categoryId)];
  const owner = await authRepository.findProfileById(ownerId);
  if (!owner || !category || !owner.createdAt) {
    throw ApiError.notFound("Product not found");
  }
  return {
    ...toSummary(product),
    categorySlug: category.slug,
    description: product.description,
    images: product.images,
    securityDeposit: product.securityDeposit,
    owner: {
      id: owner._id.toString(),
      name: owner.name,
      memberSince: owner.createdAt.toISOString(),
    },
  };
};

const list = async (query: ProductQuery): Promise<ProductListResponse> => {
  const { items, total } = await productRepository.findPublicPage(query);
  return {
    items: items.map(toSummary),
    total,
    page: query.page,
    pageSize: query.limit,
  };
};

const featured = async () => (await productRepository.findFeatured()).map(toSummary);
const recent = async () => (await productRepository.findRecent()).map(toSummary);

const ownerProducts = async (ownerId: string, excludeId: string) => {
  if (!mongoose.isValidObjectId(ownerId) || !mongoose.isValidObjectId(excludeId)) {
    throw ApiError.badRequest("Invalid product or owner id");
  }
  const products = await productRepository.findOwnerProducts(
    new mongoose.Types.ObjectId(ownerId),
    new mongoose.Types.ObjectId(excludeId),
  );
  return products.map(toSummary);
};

const getPublic = async (id: string) => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.notFound("Product not found");
  const product = await productRepository.findPublicById(new mongoose.Types.ObjectId(id));
  if (!product) throw ApiError.notFound("Product not found");
  return toDetail(product);
};

const getManaged = async (id: string, ownerId: string) => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.notFound("Product not found");
  const product = await productRepository.findOwnedById(new mongoose.Types.ObjectId(id), new mongoose.Types.ObjectId(ownerId));
  if (!product) throw ApiError.notFound("Product not found");
  return toDetail(product);
};

const getContact = async (id: string): Promise<{ phone: string }> => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.notFound("Product not found");
  const product = await productRepository.findPublicById(new mongoose.Types.ObjectId(id));
  if (!product) throw ApiError.notFound("Product not found");
  const owner = await authRepository.findProfileById(product.owner);
  if (!owner) throw ApiError.notFound("Product not found");
  return { phone: `+91 ${owner.phone}` };
};

const listMine = async (ownerId: string) => {
  const hasActiveSubscription = Boolean(await userSubscriptionService.getActiveForUser(ownerId));
  return (await productRepository.findByOwner(new mongoose.Types.ObjectId(ownerId))).map((product) => ({
    ...toSummary(product),
    status: product.status === "published" && !hasActiveSubscription ? "hidden" : product.status,
  }));
};

const create = async (input: ProductInput, ownerId: string, files: Express.Multer.File[]) => {
  const subscription = await userSubscriptionService.getActiveForUser(ownerId);
  if (!subscription) throw ApiError.forbidden("Choose an active subscription plan before creating a listing");
  const publishedCount = await productRepository.countPublishedByOwner(new mongoose.Types.ObjectId(ownerId));
  if (publishedCount >= subscription.plan.listingLimit) {
    throw ApiError.forbidden("Your plan's active listing limit has been reached");
  }
  if (!files.length || files.length > 5) throw ApiError.badRequest("Add between 1 and 5 product photos");
  const images = await storeProductImages(files);
  try {
    const product = await productRepository.create({
      ...input,
      securityDeposit: input.securityDeposit ?? null,
      images,
      owner: new mongoose.Types.ObjectId(ownerId),
    });
    return { ...toSummary(product), status: product.status };
  } catch (error) {
    await removeProductImages(images);
    throw error;
  }
};

const update = async (
  id: string,
  input: ProductInput & { keepImages: string[] },
  ownerId: string,
  files: Express.Multer.File[],
) => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.notFound("Product not found");
  const productId = new mongoose.Types.ObjectId(id);
  const userId = new mongoose.Types.ObjectId(ownerId);
  const current = await productRepository.findOwnedById(productId, userId);
  if (!current) throw ApiError.notFound("Product not found");

  const keepImages = input.keepImages ?? [];
  if (new Set(keepImages).size !== keepImages.length || keepImages.some((image) => !current.images.includes(image))) {
    throw ApiError.badRequest("Invalid image selection");
  }
  if (keepImages.length + files.length < 1 || keepImages.length + files.length > 5) {
    throw ApiError.badRequest("Keep between 1 and 5 product photos");
  }

  const addedImages = await storeProductImages(files);
  const images = [...keepImages, ...addedImages];
  let updated: ProductDocument | null;
  try {
    updated = await productRepository.updateOwned(productId, userId, {
      title: input.title,
      description: input.description,
      categoryId: input.categoryId,
      price: input.price,
      pricePeriod: input.pricePeriod,
      securityDeposit: input.securityDeposit ?? null,
      city: input.city,
      isAvailable: input.isAvailable,
      images,
    });
    if (!updated) throw ApiError.notFound("Product not found");
  } catch (error) {
    await removeProductImages(addedImages);
    throw error;
  }
  await removeProductImages(current.images.filter((image) => !keepImages.includes(image)));
  return { ...toSummary(updated), status: updated.status };
};

const remove = async (id: string, ownerId: string): Promise<void> => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.notFound("Product not found");
  const product = await productRepository.deleteOwned(new mongoose.Types.ObjectId(id), new mongoose.Types.ObjectId(ownerId));
  if (!product) throw ApiError.notFound("Product not found");
  await removeProductImages(product.images);
};

export const productService = { list, featured, recent, ownerProducts, getPublic, getManaged, getContact, listMine, create, update, remove };
