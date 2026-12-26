import assert from "node:assert/strict";
import test from "node:test";
import { ValidationError } from "yup";
import { loginSchema, registerSchema } from "./auth.schema.js";

test("registration normalizes email and removes fields outside the API contract", async () => {
  const result = await registerSchema.validate(
    {
      body: {
        name: " Test User ",
        email: "TEST@EXAMPLE.COM",
        phone: "9876543210",
        password: "Password123",
        confirmPassword: "Password123",
        unexpected: "ignored",
      },
    },
    { stripUnknown: true },
  );

  assert.equal(result.body.email, "test@example.com");
  assert.equal("confirmPassword" in result.body, false);
  assert.equal("unexpected" in result.body, false);
});

test("registration rejects invalid mobile numbers and weak passwords", async () => {
  await assert.rejects(
    registerSchema.validate({
      body: { name: "Test User", email: "user@example.com", phone: "123", password: "password" },
    }),
    ValidationError,
  );
});

test("login accepts an existing password without applying registration strength rules", async () => {
  const result = await loginSchema.validate({ body: { email: "USER@EXAMPLE.COM", password: "old" } });
  assert.equal(result.body.email, "user@example.com");
  assert.equal(result.body.password, "old");
});
