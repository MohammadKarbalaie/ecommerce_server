const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { 
  register, 
  login, 
  profile, 
  updateUser, 
  deleteUser,
  changePassword,
  resetPassword
} = require("../controllers/auth.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/role.middleware");

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "src/uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: مدیریت احراز هویت
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: ثبت‌نام کاربر
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               email: { type: string }
 *               age: { type: integer }
 *               address: { type: string }
 *               nationalId: { type: string }
 *               password: { type: string }
 *               role: { type: string, enum: [admin, user], default: user }
 *               avatar: { type: string, format: binary }
 *     responses:
 *       201:
 *         description: کاربر با موفقیت ثبت شد
 */
router.post("/register", upload.single("avatar"), register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: ورود کاربر
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: موفقیت (برگشت توکن)
 */
router.post("/login", login);

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: پروفایل کاربر
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: اطلاعات پروفایل
 */
router.get("/profile", authMiddleware, profile);

/**
 * @swagger
 * /api/auth/admin-data:
 *   get:
 *     summary: فقط برای ادمین
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: داده‌های مخصوص ادمین
 */
router.get("/admin-data", authMiddleware, adminOnly, (req, res) => {
  res.json({ message: "این داده‌ها فقط برای ادمین نمایش داده می‌شوند" });
});

/**
 * @swagger
 * /api/auth/update:
 *   patch:
 *     summary: بروزرسانی اطلاعات کاربر (داینامیک - هر فیلدی خواست ارسال کند)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               email: { type: string }
 *               age: { type: integer }
 *               address: { type: string }
 *               nationalId: { type: string }
 *               password: { type: string }
 *               avatar: { type: string, format: binary }
 *     responses:
 *       200:
 *         description: کاربر با موفقیت بروزرسانی شد
 */
router.patch("/update", authMiddleware, upload.single("avatar"), updateUser);

/**
 * @swagger
 * /api/auth/delete:
 *   delete:
 *     summary: حذف حساب کاربری
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: کاربر حذف شد
 */
router.delete("/delete", authMiddleware, deleteUser);

/**
 * @swagger
 * /api/auth/change-password:
 *   patch:
 *     summary: تغییر پسورد توسط خود کاربر
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oldPassword: { type: string }
 *               newPassword: { type: string }
 *     responses:
 *       200:
 *         description: پسورد با موفقیت تغییر کرد
 */
router.patch("/change-password", authMiddleware, changePassword);

/**
 * @swagger
 * /api/auth/reset-password/{id}:
 *   patch:
 *     summary: ریست پسورد کاربر توسط ادمین
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: آیدی کاربر
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newPassword: { type: string }
 *     responses:
 *       200:
 *         description: پسورد کاربر با موفقیت ریست شد
 */
router.patch("/reset-password/:id", authMiddleware, adminOnly, resetPassword);

module.exports = router;
