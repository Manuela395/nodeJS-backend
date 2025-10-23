import { Router } from "express";
import { createAppointmentController, getAllAppointmentsController, updateAppointmentController, deleteAppointmentController } from "../controllers/appointments.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createAppointmentController);
r.get("/getAll", requireAuth, getAllAppointmentsController);
r.put("/update", requireAuth, updateAppointmentController);
r.delete("/delete/:id", requireAuth, deleteAppointmentController);

export default r;
