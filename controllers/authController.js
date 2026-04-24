// controllers/authController.js
import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// تسجيل الدخول
export const login = (req, res) => {
  const { emailOrPhoneOrUsername, password } = req.body;

  if (!emailOrPhoneOrUsername || !password) {
    return res.status(400).json({ message: "Please provide all fields" });
  }

  // نجيب المستخدم من قاعدة البيانات
  const query = `
    SELECT * FROM users 
    WHERE email = ? OR phone = ? OR username = ?
  `;

  db.query(
    query,
    [emailOrPhoneOrUsername, emailOrPhoneOrUsername, emailOrPhoneOrUsername],
    async (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      if (results.length === 0)
        return res.status(404).json({ message: "User not found" });

      const user = results[0];

      // نتحقق من كلمة المرور
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid password" });

      // إنشاء توكن JWT
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      // نرجع بيانات المستخدم مع التوكن
      const { password: pw, ...userData } = user; // نشيل الباسورد من الرد
      res.json({
        message: "Login successful",
        user: userData,
        token,
      });
    }
  );
};