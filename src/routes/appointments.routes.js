import { Router } from "express";
import {
  listAppointments,
  getAppointment,
  createAppointmentController,
  updateAppointmentController,
  deleteAppointmentController,
} from "../controllers/appointments.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", requiredAuth, listAppointments);
router.get("/:id", requiredAuth, getAppointment);
router.post("/", requiredAuth, createAppointmentController);
router.put("/:id", requiredAuth, updateAppointmentController);
router.delete("/:id", requiredAuth, deleteAppointmentController);

export default router;

