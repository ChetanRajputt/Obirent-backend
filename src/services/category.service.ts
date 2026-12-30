import categoryRepository from "../repositories/category.repository.js";

const getCategoryTree = async () => {
  const categories = await categoryRepository.findAll();

  const childrenByParent = new Map<string, typeof categories>();
  for (const category of categories) {
    if (!category.parentId) continue;
    const parentKey = category.parentId.toString();
    childrenByParent.set(parentKey, [...(childrenByParent.get(parentKey) ?? []), category]);
  }

  return categories
    .filter((category) => !category.parentId)
    .map((category) => ({ category, children: childrenByParent.get(category._id.toString()) ?? [] }));
};

const categoryService = { getCategoryTree };

export default categoryService;