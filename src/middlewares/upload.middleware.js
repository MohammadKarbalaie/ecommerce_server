const multer = require("multer");
const path = require("path");

// ذخیره فایل‌ها در مسیر uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/uploads/products");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// فقط فایل‌های تصویری مجاز هستند
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".gif", ".webp"].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("فقط فایل‌های تصویری مجاز هستند"), false);
  }
};

const upload = multer({ storage, fileFilter });

// آپلود محصول: thumbnail (تکی) و images (چندتایی)
const productUploader = upload.fields([
  { name: "thumbnail", maxCount: 1 },
  { name: "images", maxCount: 10 },
]);

module.exports = { productUploader };
