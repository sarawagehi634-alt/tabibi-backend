// routes/doctors.js
import express from "express";
import { getAllDoctors, getDoctorById } from "../controllers/doctorController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getAllDoctors);
router.get("/:id", verifyToken, getDoctorById);

export default router;