// routes/prescriptions.js
import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// إضافة روشتة
router.post("/", async (req, res) => {
  const { appointment_id, diagnosis, notes } = req.body;

  try {
    await db.execute(
      "INSERT INTO prescriptions (appointment_id, diagnosis, notes) VALUES (?, ?, ?)",
      [appointment_id, diagnosis, notes]
    );
    res.status(201).json({ message: "Prescription added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// جلب روشتة
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [prescription] = await db.execute(
      "SELECT * FROM prescriptions WHERE id=?",
      [id]
    );
    res.json(prescription[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;