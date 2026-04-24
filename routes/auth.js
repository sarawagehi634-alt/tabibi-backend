// routes/auth.js
import express from "express";
import { login } from "../controllers/authController.js";

const router = express.Router();

// مسار تسجيل الدخول
router.post("/login", login);

export default router;