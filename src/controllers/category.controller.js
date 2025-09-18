const Category = require("../models/category.model");

// 📌 ایجاد دسته‌بندی
exports.createCategory = async (req, res) => {
  try {
    const { name, parent } = req.body;

    const category = new Category({
      name,
      parent: parent || null,
    });

    await category.save();
    res.status(201).json({ message: "دسته‌بندی ایجاد شد", category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 گرفتن همه دسته‌بندی‌ها (به‌صورت درختی)
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().lean();

    // دسته‌ها را درختی بسازیم
    const buildTree = (parentId = null) =>
      categories
        .filter(cat => String(cat.parent) === String(parentId))
        .map(cat => ({ ...cat, children: buildTree(cat._id) }));

    res.json(buildTree());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 گرفتن یک دسته‌بندی
exports.getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "دسته‌بندی یافت نشد" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 بروزرسانی دسته‌بندی
exports.updateCategory = async (req, res) => {
  try {
    const updates = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!category) return res.status(404).json({ message: "دسته‌بندی یافت نشد" });

    res.json({ message: "بروزرسانی شد", category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 حذف دسته‌بندی (و زیر دسته‌ها)
exports.deleteCategory = async (req, res) => {
  try {
    const deleteRecursively = async (id) => {
      const children = await Category.find({ parent: id });
      for (let child of children) {
        await deleteRecursively(child._id);
      }
      await Category.findByIdAndDelete(id);
    };

    await deleteRecursively(req.params.id);

    res.json({ message: "دسته‌بندی و زیر دسته‌ها حذف شدند" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 ایجاد چند دسته‌بندی به صورت همزمان (Bulk Insert)
exports.bulkCreateCategories = async (req, res) => {
  try {
    const { categories } = req.body; // انتظار داریم یه آرایه از name ها باشه

    if (!categories || !Array.isArray(categories) || categories.length === 0) {
      return res.status(400).json({ message: "لیست دسته‌بندی‌ها الزامی است" });
    }

    // ساختن دسته‌ها
    const newCategories = await Category.insertMany(
      categories.map((name) => ({ name }))
    );

    res.status(201).json({
      message: "دسته‌بندی‌ها با موفقیت ایجاد شدند",
      categories: newCategories,
    });
  } catch (err) {
    res.status(500).json({ message: "خطا در ایجاد دسته‌بندی‌ها", error: err.message });
  }
};