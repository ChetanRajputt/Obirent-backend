import Category from "../models/category.model.js";

const categoryRepository = {
  findAll: () => Category.find().sort({ sortOrder: 1, name: 1 }).lean(),
};

export default categoryRepository;