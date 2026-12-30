import * as yup from "yup";
import { PRODUCT_CITIES, PRODUCT_CATEGORIES, RENTAL_PERIODS } from "../lib/productCatalog.js";

const objectIdPattern = /^[a-f\d]{24}$/i;
const objectId = yup.string().matches(objectIdPattern, "Id is invalid").required();
const price = yup.number().transform((value, original) => (original === "" ? null : value)).min(0).nullable();

const productFields = {
  title: yup.string().trim().min(3).max(120).required(),
  description: yup.string().trim().min(20).max(2000).required(),
  categoryId: yup.string().oneOf(PRODUCT_CATEGORIES.map(({ id }) => id)).required(),
  price: yup.number().transform((value, original) => (original === "" ? undefined : value)).min(0.01).required(),
  pricePeriod: yup.mixed<(typeof RENTAL_PERIODS)[number]>().oneOf([...RENTAL_PERIODS]).required(),
  securityDeposit: price.optional(),
  city: yup.string().oneOf([...PRODUCT_CITIES]).required(),
  isAvailable: yup.boolean().required(),
};

const keepImages = yup
  .array(yup.string().matches(/^\/uploads\/products\/[a-f\d-]+\.(?:jpg|png|webp)$/i))
  .transform((value, original) => {
    if (typeof original !== "string") return value;
    try {
      const parsed: unknown = JSON.parse(original);
      return parsed;
    } catch {
      return original;
    }
  })
  .default([]);

export const createProductSchema = yup.object({
  body: yup.object(productFields).required(),
});

export const updateProductSchema = yup.object({
  params: yup.object({ id: objectId }).required(),
  body: yup.object({ ...productFields, keepImages }).required(),
});

export const productIdSchema = yup.object({
  params: yup.object({ id: objectId }).required(),
});

export const ownerProductsSchema = yup.object({
  params: yup.object({ ownerId: objectId }).required(),
  query: yup.object({
    excludeId: yup.string().matches(objectIdPattern, "Id is invalid").required(),
  }),
});

export const productsQuerySchema = yup.object({
  query: yup
    .object({
      q: yup.string().trim().max(100).optional(),
      category: yup.string().oneOf(PRODUCT_CATEGORIES.map(({ slug }) => slug)).optional(),
      city: yup.string().oneOf([...PRODUCT_CITIES]).optional(),
      minPrice: yup.number().min(0).optional(),
      maxPrice: yup.number().min(0).optional(),
      availableOnly: yup.boolean().optional(),
      sort: yup.mixed<"latest" | "price_asc" | "price_desc">().oneOf(["latest", "price_asc", "price_desc"]).default("latest"),
      page: yup.number().integer().min(1).default(1),
      limit: yup.number().integer().min(1).max(50).default(8),
    })
    .test("price-range", "Maximum price must be greater than or equal to minimum price", (value) =>
      value?.minPrice === undefined || value.maxPrice === undefined || value.maxPrice >= value.minPrice,
    ),
});
