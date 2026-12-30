import assert from "node:assert/strict";
import test from "node:test";
import { ValidationError } from "yup";
import { subscriptionPlanSchema } from "./subscriptionPlan.schema.js";

const validPlan = {
  name: "Starter",
  description: "A plan for a small number of listings.",
  price: "499",
  durationDays: "30",
  listingLimit: "5",
  isActive: "true",
};

test("subscription plan validation converts form values to API types", async () => {
  const result = await subscriptionPlanSchema.validate({ body: validPlan }, { stripUnknown: true });
  assert.equal(result.body.price, 499);
  assert.equal(result.body.durationDays, 30);
  assert.equal(result.body.listingLimit, 5);
  assert.equal(result.body.isActive, true);
});

test("subscription plan validation rejects negative price and invalid limits", async () => {
  await assert.rejects(
    subscriptionPlanSchema.validate({ body: { ...validPlan, price: "-1" } }),
    ValidationError,
  );
  await assert.rejects(
    subscriptionPlanSchema.validate({ body: { ...validPlan, durationDays: "0" } }),
    ValidationError,
  );
  await assert.rejects(
    subscriptionPlanSchema.validate({ body: { ...validPlan, listingLimit: "1.5" } }),
    ValidationError,
  );
});
