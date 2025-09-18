const express = require("express");
const router = express.Router();
const {
  getMyCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} = require("../controllers/cart.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: مدیریت سبد خرید
 */

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: دریافت سبد خرید کاربر
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: اطلاعات کامل سبد خرید
 */
router.get("/", authMiddleware, getMyCart);

/**
 * @swagger
 * /api/cart:
 *   post:
 *     summary: افزودن محصول به سبد خرید
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *                 description: آیدی محصول
 *               quantity:
 *                 type: integer
 *                 default: 1
 *     responses:
 *       201:
 *         description: محصول به سبد خرید اضافه شد
 */
router.post("/", authMiddleware, addToCart);

/**
 * @swagger
 * /api/cart/{itemId}:
 *   patch:
 *     summary: بروزرسانی تعداد یک آیتم در سبد خرید
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: itemId
 *         in: path
 *         required: true
 *         description: آیدی آیتم داخل سبد خرید
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: آیتم بروزرسانی شد
 */
router.patch("/:itemId", authMiddleware, updateCartItem);

/**
 * @swagger
 * /api/cart/{itemId}:
 *   delete:
 *     summary: حذف یک آیتم از سبد خرید
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: itemId
 *         in: path
 *         required: true
 *         description: آیدی آیتم داخل سبد خرید
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: آیتم از سبد خرید حذف شد
 */
router.delete("/:itemId", authMiddleware, removeCartItem);

/**
 * @swagger
 * /api/cart:
 *   delete:
 *     summary: خالی کردن کل سبد خرید
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: سبد خرید خالی شد
 */
router.delete("/", authMiddleware, clearCart);

module.exports = router;
