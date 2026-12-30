import type { RequestHandler } from "express";
import { sendCreated, sendSuccess } from "../helpers/response.helper.js";
import { categoryService } from "../services/category.service.js";
import { productService } from "../services/product.service.js";
import type { ProductInput, ProductQuery } from "../types/product.types.js";
import { ApiError } from "../utils/apiError.js";

const listCategories: RequestHandler = async (_req, res) => {
  sendSuccess(res, await categoryService.list());
};

const list: RequestHandler = async (req, res) => {
  const { query } = req.validated as { query: ProductQuery };
  sendSuccess(res, await productService.list(query));
};

const featured: RequestHandler = async (_req, res) => {
  sendSuccess(res, await productService.featured());
};

const recent: RequestHandler = async (_req, res) => {
  sendSuccess(res, await productService.recent());
};

const ownerProducts: RequestHandler = async (req, res) => {
  const { params, query } = req.validated as { params: { ownerId: string }; query: { excludeId: string } };
  sendSuccess(res, await productService.ownerProducts(params.ownerId, query.excludeId));
};

const getPublic: RequestHandler = async (req, res) => {
  const { params } = req.validated as { params: { id: string } };
  sendSuccess(res, await productService.getPublic(params.id));
};

const getManaged: RequestHandler = async (req, res) => {
  const { params } = req.validated as { params: { id: string } };
  if (!req.authUser) throw ApiError.unauthorized();
  sendSuccess(res, await productService.getManaged(params.id, req.authUser.id));
};

const getContact: RequestHandler = async (req, res) => {
  const { params } = req.validated as { params: { id: string } };
  sendSuccess(res, await productService.getContact(params.id));
};

const listMine: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  sendSuccess(res, await productService.listMine(req.authUser.id));
};

const create: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  const { body } = req.validated as { body: ProductInput };
  const files = (req.files ?? []) as Express.Multer.File[];
  sendCreated(res, await productService.create(body, req.authUser.id, files), "Listing created successfully");
};

const update: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  const { params, body } = req.validated as { params: { id: string }; body: ProductInput & { keepImages: string[] } };
  const files = (req.files ?? []) as Express.Multer.File[];
  sendSuccess(res, await productService.update(params.id, body, req.authUser.id, files), { message: "Listing updated successfully" });
};

const remove: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  const { params } = req.validated as { params: { id: string } };
  await productService.remove(params.id, req.authUser.id);
  sendSuccess(res, null, { message: "Listing deleted successfully" });
};

export const productController = { listCategories, list, featured, recent, ownerProducts, getPublic, getManaged, getContact, listMine, create, update, remove };
