// Just admin
exports.adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "دسترسی فقط برای ادمین مجاز است" });
  }
  next();
};
