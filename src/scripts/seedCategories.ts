import mongoose from "mongoose";
import { connectDb } from "../config/mongodb.config.js";
import { CATEGORY_SEEDS } from "../lib/categoryCatalog.js";
import { CategoryModel } from "../models/category.model.js";

const seedCategories = async (): Promise<void> => {
  await connectDb();

  try {
    const subcategoryCount = CATEGORY_SEEDS.reduce((count, category) => count + category.children.length, 0);

    for (const [sortOrder, category] of CATEGORY_SEEDS.entries()) {
      const parent = await CategoryModel.findOneAndUpdate(
        { slug: category.slug },
        {
          $set: {
            slug: category.slug,
            name: category.name,
            icon: category.icon,
            isPopular: category.isPopular,
            sortOrder,
            parentId: null,
          },
        },
        { upsert: true, returnDocument: "after", runValidators: true },
      ).exec();

      for (const [childSortOrder, child] of category.children.entries()) {
        await CategoryModel.updateOne(
          { slug: child.slug },
          {
            $set: {
              slug: child.slug,
              name: child.name,
              icon: category.icon,
              isPopular: false,
              sortOrder: childSortOrder,
              parentId: parent._id,
            },
          },
          { upsert: true, runValidators: true },
        ).exec();
      }
    }
    console.log(`Seeded ${CATEGORY_SEEDS.length} categories and ${subcategoryCount} subcategories`);
  } finally {
    await mongoose.disconnect();
  }
};

seedCategories().catch((error: unknown) => {
  console.error("Failed to seed categories", error);
  process.exitCode = 1;
});
