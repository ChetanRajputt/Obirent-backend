import assert from "node:assert/strict";
import test from "node:test";
import { getProductImageExtension } from "./productImage.helper.js";

test("product image validation recognizes supported file signatures", () => {
  assert.equal(getProductImageExtension(Buffer.from([0xff, 0xd8, 0xff, 0x00])), "jpg");
  assert.equal(
    getProductImageExtension(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    "png",
  );
  const webp = Buffer.alloc(12);
  webp.write("RIFF", 0, "ascii");
  webp.write("WEBP", 8, "ascii");
  assert.equal(getProductImageExtension(webp), "webp");
  assert.equal(getProductImageExtension(Buffer.from("not an image")), undefined);
});
