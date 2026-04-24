// routes/appointments.js
import express from "express";
import { createAppointment, getAppointmentsByUser } from "../controllers/appointmentController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createAppointment);
router.get("/user", verifyToken, getAppointmentsByUser);

export default router;