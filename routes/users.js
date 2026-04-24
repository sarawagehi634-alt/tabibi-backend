// routes/users.js
import express from "express";
import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// جلب الملف الشخصي
router.get("/profile/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [user] = await db.execute("SELECT id, name, email, phone, age, gender, height, weight FROM users WHERE id=?", [id]);
    if (user.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(user[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// تحديث الملف الشخصي
router.put("/profile/:id", async (req, res) => {
  const { id } = req.params;
  const { name, phone, age, gender, height, weight } = req.body;

  try {
    await db.execute(
      "UPDATE users SET name=?, phone=?, age=?, gender=?, height=?, weight=? WHERE id=?",
      [name, phone, age, gender, height, weight, id]
    );
    res.json({ message: "Profile updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;