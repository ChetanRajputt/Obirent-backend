import type { Types } from "mongoose";
import categoryRepository from "../repositories/category.repository.js";
import productRepository from "../repositories/product.repository.js";
import type { ListProductsQuery } from "../validations/product.schema.js";

const resolveCategoryIds = async (slug: string): Promise<Types.ObjectId[]> => {
  const category = await categoryRepository.findBySlug(slug);
  if (!category) return [];

  const children = await categoryRepository.findChildren(category._id);
  return [category._id, ...children.map((child) => child._id)];
};

const listProducts = async (query: ListProductsQuery) => {
  const categoryIds = query.category ? await resolveCategoryIds(query.category) : undefined;

  const { items, total } = await productRepository.findPublishedPage(
    {
      q: query.q,
      categoryIds,
      city: query.city,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      availableOnly: query.available,
      ownerId: query.ownerId,
      excludeId: query.excludeId,
    },
    query.sort,
    query.page,
    query.limit,
  );

  return { items, total, page: query.page, pageSize: query.limit };
};

const productService = { listProducts };

export default productService;