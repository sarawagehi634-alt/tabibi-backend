// controllers/notificationController.js
import { db } from "../config/db.js";

export const getNotifications = async (req, res) => {
  try {
    const [notifications] = await db.execute("SELECT * FROM notifications WHERE user_id=?", [req.user.id]);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};