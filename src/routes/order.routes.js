const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrder,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
} = require("../controllers/order.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/role.middleware");

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: مدیریت سفارش‌ها
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: ایجاد سفارش جدید
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product: { type: string }
 *                     quantity: { type: integer }
 *                     price: { type: number }
 *               shippingAddress: { type: string }
 *               paymentMethod:
 *                 type: string
 *                 enum: [cod, online]
 *     responses:
 *       201:
 *         description: سفارش ایجاد شد
 */
router.post("/", authMiddleware, createOrder);

/**
 * @swagger
 * /api/orders/my:
 *   get:
 *     summary: دریافت سفارش‌های کاربر لاگین کرده
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: لیست سفارش‌های کاربر
 */
router.get("/my", authMiddleware, getMyOrders);

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: دریافت همه سفارش‌ها (فقط ادمین)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: لیست همه سفارش‌ها
 */
router.get("/", authMiddleware, adminOnly, getAllOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: دریافت جزئیات یک سفارش
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: جزئیات سفارش
 */
router.get("/:id", authMiddleware, getOrder);

/**
 * @swagger
 * /api/orders/{id}:
 *   patch:
 *     summary: بروزرسانی سفارش (فقط ادمین)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               shippingAddress: { type: string }
 *               paymentMethod: { type: string }
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product: { type: string }
 *                     quantity: { type: integer }
 *     responses:
 *       200:
 *         description: سفارش بروزرسانی شد
 */
router.patch("/:id", authMiddleware, adminOnly, updateOrder);

/**
 * @swagger
 * /api/orders/{id}:
 *   delete:
 *     summary: حذف سفارش (فقط ادمین)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: سفارش حذف شد
 */
router.delete("/:id", authMiddleware, adminOnly, deleteOrder);

/**
 * @swagger
 * /api/orders/{id}/status:
 *   patch:
 *     summary: بروزرسانی وضعیت سفارش (فقط ادمین)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, processing, shipped, delivered, cancelled]
 *     responses:
 *       200:
 *         description: وضعیت سفارش بروزرسانی شد
 */
router.patch("/:id/status", authMiddleware, adminOnly, updateOrderStatus);

module.exports = router;
