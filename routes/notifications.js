// routes/notifications.js
import express from "express";
import { getNotifications } from "../controllers/notificationController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/user", verifyToken, getNotifications);

export default router;