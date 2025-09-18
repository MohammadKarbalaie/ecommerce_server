const express = require("express");
const router = express.Router();
const {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/role.middleware");
const { bulkCreateCategories } = require("../controllers/category.controller");
/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: مدیریت دسته‌بندی‌ها
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: ایجاد دسته‌بندی جدید (فقط ادمین)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               parent: { type: string, nullable: true, description: "شناسه دسته والد (اختیاری)" }
 *     responses:
 *       201:
 *         description: دسته‌بندی ایجاد شد
 *       403:
 *         description: فقط ادمین می‌تواند این عملیات را انجام دهد
 */
router.post("/", authMiddleware, adminOnly, createCategory);

/**
 * @swagger
 * /api/categories/bulk:
 *   post:
 *     summary: ایجاد چند دسته‌بندی همزمان
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categories:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: دسته‌بندی‌ها با موفقیت ایجاد شدند
 */
router.post("/bulk", authMiddleware, adminOnly, bulkCreateCategories);

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: گرفتن همه دسته‌بندی‌ها به‌صورت درختی
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: لیست دسته‌بندی‌ها
 */
router.get("/", getCategories);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: گرفتن یک دسته‌بندی
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: اطلاعات دسته‌بندی
 */
router.get("/:id", getCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   patch:
 *     summary: بروزرسانی دسته‌بندی (فقط ادمین)
 *     tags: [Categories]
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
 *               name: { type: string }
 *               parent: { type: string, nullable: true }
 *     responses:
 *       200:
 *         description: دسته‌بندی بروزرسانی شد
 *       403:
 *         description: فقط ادمین می‌تواند این عملیات را انجام دهد
 */
router.patch("/:id", authMiddleware, adminOnly, updateCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   delete:
 *     summary: حذف دسته‌بندی (همراه با زیر دسته‌ها، فقط ادمین)
 *     tags: [Categories]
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
 *         description: دسته‌بندی حذف شد
 *       403:
 *         description: فقط ادمین می‌تواند این عملیات را انجام دهد
 */
router.delete("/:id", authMiddleware, adminOnly, deleteCategory);


module.exports = router;
