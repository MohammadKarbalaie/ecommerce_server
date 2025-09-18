const Product = require("../models/product.model");
const Category = require("../models/category.model");

exports.createProduct = async (req, res) => {
  try {
    const data = req.body;

    // دسته اصلی الزامی است
    if (!data.category) return res.status(400).json({ message: "category الزامی است" });
    const categoryExists = await Category.findById(data.category);
    if (!categoryExists) return res.status(404).json({ message: "دسته‌بندی یافت نشد" });

    // بررسی زیر دسته‌ها اگر داده شده باشند
    if (data.subcategories && data.subcategories.length > 0) {
      const subs = await Category.find({ _id: { $in: data.subcategories } });
      if (subs.length !== data.subcategories.length) {
        return res.status(400).json({ message: "برخی از زیر دسته‌ها معتبر نیستند" });
      }
    }

    if (req.files?.thumbnail?.[0]) data.thumbnail = req.files.thumbnail[0].filename;
    if (req.files?.images) data.images = req.files.images.map(f => f.filename);

    const product = await Product.create(data);
    res.status(201).json({ message: "محصول ایجاد شد", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 همه محصولات با صفحه‌بندی
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find().populate("category", "name").skip(skip).limit(parseInt(limit)),
      Product.countDocuments(),
    ]);

    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 یک محصول
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category", "name");
    if (!product) return res.status(404).json({ message: "محصول یافت نشد" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✏️ بروزرسانی محصول
exports.updateProduct = async (req, res) => {
  try {
    const updates = req.body;

    if (updates.category) {
      const c = await Category.findById(updates.category);
      if (!c) return res.status(404).json({ message: "دسته‌بندی یافت نشد" });
    }

    if (updates.subcategories && updates.subcategories.length > 0) {
      const subs = await Category.find({ _id: { $in: updates.subcategories } });
      if (subs.length !== updates.subcategories.length) {
        return res.status(400).json({ message: "برخی از زیر دسته‌ها معتبر نیستند" });
      }
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "محصول یافت نشد" });

    if (req.files?.thumbnail?.[0]) updates.thumbnail = req.files.thumbnail[0].filename;
    if (req.files?.images) {
      updates.images = [...(product.images || []), ...req.files.images.map(f => f.filename)];
    }

    const doc = await Product.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true })
      .populate("category", "name")
      .populate("subcategories", "name");

    res.json({ message: "محصول بروزرسانی شد", product: doc });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ حذف محصول
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "محصول یافت نشد" });
    res.json({ message: "محصول حذف شد" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
