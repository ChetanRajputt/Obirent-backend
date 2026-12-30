import { categoryRepository } from "../repositories/category.repository.js";

const list = async () => {
  const categories = await categoryRepository.findAll();
  const childrenByParentId = new Map<string, typeof categories>();

  for (const category of categories) {
    if (!category.parentId) continue;
    const parentId = category.parentId.toString();
    const children = childrenByParentId.get(parentId) ?? [];
    children.push(category);
    childrenByParentId.set(parentId, children);
  }

  return categories
    .filter((category) => !category.parentId)
    .map((category) => ({
      id: category._id.toString(),
      slug: category.slug,
      name: category.name,
      icon: category.icon,
      isPopular: category.isPopular,
      children: (childrenByParentId.get(category._id.toString()) ?? []).map((child) => ({
        id: child._id.toString(),
        slug: child.slug,
        name: child.name,
      })),
    }));
};

export const categoryService = { list };
