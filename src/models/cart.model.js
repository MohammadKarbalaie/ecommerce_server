const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, default: 1, min: 1 },
    priceAtAdd: { type: Number, required: true }, // قیمت در زمان افزودن
    itemTotal: { type: Number, required: true }   // ✅ جمع کل هر آیتم
  },
  { _id: true }
);

const cartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    items: [cartItemSchema],
    totalAmount: { type: Number, default: 0 },  // ✅ جمع کل قیمت‌ها
    totalItems: { type: Number, default: 0 }    // ✅ جمع کل تعداد محصولات
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", cartSchema);
