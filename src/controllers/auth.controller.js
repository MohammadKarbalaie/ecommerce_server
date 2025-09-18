const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const JWT_EXPIRES_IN = "24h";

// register
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, age, address, nationalId, password, role } = req.body;
    const avatar = req.file ? req.file.filename : null;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "کاربر قبلاً ثبت‌نام کرده است" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      age,
      address,
      nationalId,
      password: hashedPassword,
      avatar,
      role: role || "user", 
    });

    await user.save();

    res.status(201).json({
      message: "ثبت‌نام موفقیت‌آمیز بود",
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "کاربر یافت نشد" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "پسورد اشتباه است" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      message: "ورود موفقیت‌آمیز بود",
      token,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Profile data
exports.profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//update
exports.updateUser = async (req, res) => {
  try {
    const updates = req.body;
    if (req.file) updates.avatar = req.file.filename;
    if (updates.role) delete updates.role;
   
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "کاربر یافت نشد" });

    res.json({ message: "کاربر با موفقیت بروزرسانی شد", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//delete 
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.user.id);
    if (!user) return res.status(404).json({ message: "کاربر یافت نشد" });

    res.json({ message: "کاربر با موفقیت حذف شد" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// change password (self)
exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: "پسورد قبلی و جدید الزامی است" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "کاربر یافت نشد" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "پسورد قبلی اشتباه است" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.json({ message: "پسورد شما با موفقیت تغییر کرد" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// reset password (admin only)
exports.resetPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    const { id } = req.params;

    if (!newPassword) {
      return res.status(400).json({ message: "پسورد جدید الزامی است" });
    }

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "کاربر یافت نشد" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.json({ message: "پسورد کاربر با موفقیت ریست شد" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
