import { mkdir, unlink, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import type { Express } from "express";
import { ApiError } from "../utils/apiError.js";

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const uploadsDirectory = resolve(projectDirectory, "public", "uploads");
const uploadDirectory = resolve(uploadsDirectory, "products");

const getImageExtension = (buffer: Buffer): "jpg" | "png" | "webp" | undefined => {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return "webp";
  return undefined;
};

export const storeProductImages = async (files: Express.Multer.File[]): Promise<string[]> => {
  const extensions = files.map(({ buffer }) => getImageExtension(buffer));
  if (extensions.some((extension) => !extension)) {
    throw ApiError.badRequest("Only valid JPEG, PNG or WebP images are accepted");
  }

  await mkdir(uploadDirectory, { recursive: true });
  const storedPaths: string[] = [];
  try {
    for (const [index, file] of files.entries()) {
      const filename = `${randomUUID()}.${extensions[index]}`;
      await writeFile(resolve(uploadDirectory, filename), file.buffer, { flag: "wx" });
      storedPaths.push(`/uploads/products/${filename}`);
    }
    return storedPaths;
  } catch (error) {
    await removeProductImages(storedPaths);
    throw error;
  }
};

export const removeProductImages = async (paths: string[]): Promise<void> => {
  for (const imagePath of paths) {
    if (!/^\/uploads\/products\/[a-f\d-]+\.(?:jpg|png|webp)$/i.test(imagePath)) continue;
    try {
      await unlink(resolve(uploadDirectory, imagePath.slice("/uploads/products/".length)));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
};

export const getProductImageExtension = getImageExtension;
