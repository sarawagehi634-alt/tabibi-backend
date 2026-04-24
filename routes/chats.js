// routes/chats.js
import express from "express";
import { getChats, getMessages, sendMessage } from "../controllers/chatController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getChats);
router.get("/:id/messages", verifyToken, getMessages);
router.post("/:id/messages", verifyToken, sendMessage);

export default router;