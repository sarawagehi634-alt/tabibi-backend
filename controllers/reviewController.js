// controllers/reviewController.js
import { db } from "../config/db.js";

export const addReview = async (req, res) => {
  try {
    const { doctor_id, rating, comment } = req.body;
    await db.execute(
      "INSERT INTO reviews (user_id, doctor_id, rating, comment) VALUES (?,?,?,?)",
      [req.user.id, doctor_id, rating, comment]
    );
    res.status(201).json({ message: "Review added" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReviewsByDoctor = async (req, res) => {
  try {
    const [reviews] = await db.execute("SELECT * FROM reviews WHERE doctor_id=?", [req.params.id]);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};