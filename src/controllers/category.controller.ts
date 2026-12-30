import type { RequestHandler } from "express";
import { sendSuccess } from "../helpers/response.helper.js";
import categoryResource from "../resources/category.resource.js";
import categoryService from "../services/category.service.js";

export const getCategories: RequestHandler = async (_req, res) => {
  const tree = await categoryService.getCategoryTree();
  sendSuccess(res, categoryResource.toCategoryList(tree));
};