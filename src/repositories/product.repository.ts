import mongoose, { type QueryFilter, type Types } from "mongoose";
import type { ICategory } from "../models/category.model.js";
import Product, { type IProduct } from "../models/product.model.js";
import { escapeRegex } from "../utils/regex.js";
import type { ProductSort } from "../validations/product.schema.js";
import type { ProductListRow } from "../types/product.types.js";

export interface ProductListFilter {
    q?: string | undefined;
    categoryIds?: Types.ObjectId[] | undefined;
    city?: string | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    availableOnly?: boolean | undefined;
    ownerId?: string | undefined;
    excludeId?: string | undefined;
}

type PopulatedCategory = Pick<ICategory, "name"> & { _id: Types.ObjectId };

const sortSpecs: Record<ProductSort, Record<string, 1 | -1>> = {
    latest: { createdAt: -1, _id: -1 },
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: -1 },
};

const buildFilter = (input: ProductListFilter): QueryFilter<IProduct> => {
    const filter: QueryFilter<IProduct> = { status: "published" };

    if (input.q) filter.title = new RegExp(escapeRegex(input.q), "i");
    if (input.categoryIds) filter.categoryId = mongoose.trusted({ $in: input.categoryIds });
    if (input.city) filter.city = input.city;
    if (input.minPrice !== undefined || input.maxPrice !== undefined) {
        filter.price = mongoose.trusted({
            ...(input.minPrice !== undefined && { $gte: input.minPrice }),
            ...(input.maxPrice !== undefined && { $lte: input.maxPrice }),
        });
    }
    if (input.availableOnly) filter.isAvailable = true;
    if (input.ownerId) filter.ownerId = input.ownerId;
    if (input.excludeId) filter._id = mongoose.trusted({ $ne: input.excludeId });

    return filter;
};

const findPublishedPage = async (input: ProductListFilter, sort: ProductSort, page: number, limit: number) => {
    const [items, total] = await Promise.all([
        Product.find(buildFilter(input))
            .sort(sortSpecs[sort])
            .skip((page - 1) * limit)
            .limit(limit)
            .populate("categoryId", "name")
            .lean<ProductListRow[]>(),
        Product.countDocuments(buildFilter(input)),
    ]);

    return { items, total };
};

const productRepository = { findPublishedPage };

export default productRepository;