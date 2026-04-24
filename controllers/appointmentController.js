// controllers/appointmentController.js
import { db } from "../config/db.js";

export const createAppointment = async (req, res) => {
  try {
    const { patient_id, doctor_id, date, time, type } = req.body;
    await db.execute(
      "INSERT INTO appointments (patient_id, doctor_id, date, time, type) VALUES (?,?,?,?,?)",
      [patient_id, doctor_id, date, time, type]
    );
    res.status(201).json({ message: "Appointment created" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAppointmentsByUser = async (req, res) => {
  try {
    const [appointments] = await db.execute("SELECT * FROM appointments WHERE patient_id=?", [req.user.id]);
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};