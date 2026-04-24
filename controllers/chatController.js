// controllers/chatController.js
import { db } from "../config/db.js";

export const getChats = async (req, res) => {
  try {
    const [chats] = await db.execute("SELECT * FROM chats WHERE patient_id=? OR doctor_id=?", [req.user.id, req.user.id]);
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const [messages] = await db.execute("SELECT * FROM messages WHERE chat_id=?", [req.params.id]);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { chat_id, message } = req.body;
    await db.execute("INSERT INTO messages (chat_id, sender_id, message) VALUES (?,?,?)", [chat_id, req.user.id, message]);
    res.status(201).json({ message: "Message sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};