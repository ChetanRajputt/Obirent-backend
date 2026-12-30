import { connectDb, disconnectDb } from "../config/mongodb.config.js";
import Category from "../models/category.model.js";
import { categorySeed } from "./seed-data/categories.js";

const seed = async () => {
  await connectDb();

  let subcategories = 0;

  for (const [index, item] of categorySeed.entries()) {
    const parent = await Category.findOneAndUpdate(
      { slug: item.slug },
      { $setOnInsert: { name: item.name, icon: item.icon, isPopular: item.isPopular, sortOrder: index, parentId: null } },
      { upsert: true, returnDocument: "after" },
    );
    if (!parent) throw new Error(`Could not create category: ${item.slug}`);

    for (const [childIndex, child] of item.children.entries()) {
      await Category.findOneAndUpdate(
        { slug: child.slug },
        { $setOnInsert: { name: child.name, icon: item.icon, isPopular: false, sortOrder: childIndex, parentId: parent._id } },
        { upsert: true },
      );
      subcategories++;
    }
  }

  console.log(`Seed finished: ${categorySeed.length} categories, ${subcategories} subcategories (existing ones were left untouched)`);
};

seed()
  .then(() => disconnectDb())
  .catch(async (error) => {
    console.error("Seed failed:", error instanceof Error ? error.message : error);
    await disconnectDb();
    process.exit(1);
  });