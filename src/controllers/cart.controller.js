const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

// 📌 محاسبه دوباره جمع کل
const recalcCart = (cart) => {
  cart.items.forEach(item => {
    item.itemTotal = item.priceAtAdd * item.quantity;
  });
  cart.totalAmount = cart.items.reduce((sum, item) => sum + item.itemTotal, 0);
  cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  return cart;
};

// 📌 گرفتن سبد خرید کاربر
exports.getMyCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product", "title price thumbnail");

    if (!cart) {
      return res.json({ items: [], totalItems: 0, totalAmount: 0 });
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "خطا در گرفتن سبد خرید", error: err.message });
  }
};

// 📌 افزودن محصول به سبد خرید
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "محصول یافت نشد" });

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
      existingItem.itemTotal = existingItem.priceAtAdd * existingItem.quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity: quantity || 1,
        priceAtAdd: product.price,
        itemTotal: product.price * (quantity || 1),
      });
    }

    recalcCart(cart);
    await cart.save();

    const populated = await cart.populate("items.product", "title price thumbnail");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "خطا در افزودن به سبد خرید", error: err.message });
  }
};

// 📌 بروزرسانی تعداد یک آیتم
exports.updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "سبد خرید یافت نشد" });

    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ message: "آیتم یافت نشد" });

    item.quantity = quantity;
    item.itemTotal = item.priceAtAdd * item.quantity;

    recalcCart(cart);
    await cart.save();

    const populated = await cart.populate("items.product", "title price thumbnail");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: "خطا در بروزرسانی آیتم", error: err.message });
  }
};

// 📌 حذف یک آیتم از سبد خرید
exports.removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "سبد خرید یافت نشد" });

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);

    recalcCart(cart);
    await cart.save();

    const populated = await cart.populate("items.product", "title price thumbnail");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: "خطا در حذف آیتم", error: err.message });
  }
};

// 📌 خالی کردن کل سبد خرید
exports.clearCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "سبد خرید یافت نشد" });

    cart.items = [];
    recalcCart(cart);
    await cart.save();

    res.json({ message: "سبد خرید خالی شد" });
  } catch (err) {
    res.status(500).json({ message: "خطا در خالی کردن سبد خرید", error: err.message });
  }
};
