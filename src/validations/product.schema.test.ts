import assert from "node:assert/strict";
import test from "node:test";
import { ValidationError } from "yup";
import { createProductSchema, updateProductSchema } from "./product.schema.js";

const validBody = {
  title: "Camera for rent",
  description: "A well maintained camera available for your next event.",
  categoryId: "cameras",
  price: "1500",
  pricePeriod: "day",
  securityDeposit: "",
  city: "Indore",
  isAvailable: "true",
};

test("product create normalizes multipart form values", async () => {
  const result = await createProductSchema.validate({ body: validBody }, { stripUnknown: true });
  assert.equal(result.body.price, 1500);
  assert.equal(result.body.securityDeposit, null);
  assert.equal(result.body.isAvailable, true);
});

test("product create rejects an unsupported category or rental period", async () => {
  await assert.rejects(
    createProductSchema.validate({ body: { ...validBody, categoryId: "not-a-category" } }),
    ValidationError,
  );
  await assert.rejects(
    createProductSchema.validate({ body: { ...validBody, pricePeriod: "year" } }),
    ValidationError,
  );
});

test("product update parses the retained image URL list and validates ids", async () => {
  const image = "/uploads/products/2d3f0b29-2525-45a1-9ae5-b2e6054a7fd7.webp";
  const result = await updateProductSchema.validate({
    params: { id: "507f1f77bcf86cd799439011" },
    body: { ...validBody, keepImages: JSON.stringify([image]) },
  });
  assert.deepEqual(result.body.keepImages, [image]);
  await assert.rejects(
    updateProductSchema.validate({
      params: { id: "not-an-object-id" },
      body: { ...validBody, keepImages: JSON.stringify([image]) },
    }),
    ValidationError,
  );
});
