import * as yup from "yup";
import { objectIdSchema } from "../helpers/validation.helper.js";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, PRODUCT_SORT_OPTIONS } from "../lib/constants.js";

export type ProductSort = (typeof PRODUCT_SORT_OPTIONS)[number];

export const listProductsSchema = yup.object({
  query: yup
    .object({
      q: yup
        .string()
        .trim()
        .max(100)
        .transform((value: string) => value || undefined),
      category: yup.string().trim().lowercase().max(80),
      city: yup.string().trim().max(80),
      minPrice: yup.number().typeError("Min price must be a number").min(0),
      maxPrice: yup
        .number()
        .typeError("Max price must be a number")
        .min(0)
        .test("max-gte-min", "Max price must be at least min price", function (value) {
          const { minPrice } = this.parent as { minPrice?: number };
          return value === undefined || minPrice === undefined || value >= minPrice;
        }),
      available: yup.boolean(),
      sort: yup.mixed<ProductSort>().oneOf(PRODUCT_SORT_OPTIONS).default("latest"),
      page: yup.number().typeError("Page must be a number").integer().min(1).default(1),
      limit: yup.number().typeError("Limit must be a number").integer().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
      ownerId: objectIdSchema("Owner id").optional(),
      excludeId: objectIdSchema("Product id").optional(),
    })
    .required(),
});

export const getProductSchema = yup.object({
  params: yup.object({ id: objectIdSchema("Product id") }).required(),
});

export type ListProductsQuery = yup.InferType<typeof listProductsSchema>["query"];