import { Router } from "express";
import multer from "multer";
import { productController } from "../controllers/product.controller.js";
import { ApiError } from "../utils/apiError.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateClientOrigin } from "../middleware/origin.middleware.js";
import { validate } from "../middleware/validation.middleware.js";
import {
  createProductSchema,
  ownerProductsSchema,
  productIdSchema,
  productsQuerySchema,
  updateProductSchema,
} from "../validations/product.schema.js";

const uploadImages = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      callback(ApiError.badRequest("Only JPEG, PNG or WebP images are accepted"));
      return;
    }
    callback(null, true);
  },
});

export const productRouter = Router();

productRouter.get("/categories", productController.listCategories);
productRouter.get("/products/featured", productController.featured);
productRouter.get("/products/recent", productController.recent);
productRouter.get("/products/mine", requireAuth, productController.listMine);
productRouter.get("/products/owner/:ownerId", validate(ownerProductsSchema), productController.ownerProducts);
productRouter.get("/products/:id/manage", requireAuth, validate(productIdSchema), productController.getManaged);
productRouter.get("/products/:id/contact", requireAuth, validate(productIdSchema), productController.getContact);
productRouter.get("/products", validate(productsQuerySchema), productController.list);
productRouter.get("/products/:id", validate(productIdSchema), productController.getPublic);
productRouter.post(
  "/products",
  validateClientOrigin,
  requireAuth,
  uploadImages.array("images", 5),
  validate(createProductSchema),
  productController.create,
);
productRouter.patch(
  "/products/:id",
  validateClientOrigin,
  requireAuth,
  uploadImages.array("images", 5),
  validate(updateProductSchema),
  productController.update,
);
productRouter.delete("/products/:id", validateClientOrigin, requireAuth, validate(productIdSchema), productController.remove);
