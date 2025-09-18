const Order = require("../models/order.model");

// ایجاد سفارش جدید
exports.createOrder = async (req, res) => {
  try {
    console.log("USER FROM TOKEN:", req.user);
    const { products, shippingAddress, paymentMethod } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "محصولات الزامی هستند" });
    }

    // محاسبه مبلغ کل
    const totalAmount = products.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = new Order({
      user: req.user.id,
      products,
      totalAmount,
      shippingAddress,
      paymentMethod,
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: "خطا در ایجاد سفارش", error: err.message });
  }
};

// گرفتن همه سفارش‌ها (فقط ادمین)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "fname lname email")
      .populate("products.product", "title price");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت سفارش‌ها", error: err.message });
  }
};

// گرفتن سفارش‌های کاربر لاگین کرده
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("products.product", "title price");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت سفارش‌های شما", error: err.message });
  }
};

// گرفتن یک سفارش
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "fname lname email")
      .populate("products.product", "title price");
    if (!order) return res.status(404).json({ message: "سفارش پیدا نشد" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت سفارش", error: err.message });
  }
};

// بروزرسانی سفارش (فقط ادمین)
exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!order) return res.status(404).json({ message: "سفارش پیدا نشد" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "خطا در بروزرسانی سفارش", error: err.message });
  }
};

// حذف سفارش (فقط ادمین)
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "سفارش پیدا نشد" });
    res.json({ message: "سفارش حذف شد" });
  } catch (err) {
    res.status(500).json({ message: "خطا در حذف سفارش", error: err.message });
  }
};

// بروزرسانی وضعیت سفارش (فقط ادمین)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "سفارش پیدا نشد" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "خطا در بروزرسانی وضعیت سفارش", error: err.message });
  }
};
