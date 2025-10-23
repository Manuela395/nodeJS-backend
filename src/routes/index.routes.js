import { Router } from "express";
import authRoutes from "./auth.routes.js";
//import devRoutes from "/dev.routes.js";
import userRoutes from "./users.routes.js";
import roleRoutes from "./roles.routes.js";
import devicesRoutes from "./devices.routes.js";
import appointmentsRoutes from "./appointments.routes.js";
import clinicalRoutes from "./clinical.routes.js";
import ecgSessionsRoutes from "./ecgSessions.routes.js";
import ecgReadingsRoutes from "./ecgReadings.routes.js";
import alertsRoutes from "./alerts.routes.js";
import notesRoutes from "./notes.routes.js";


const api = Router();
api.use("/auth", authRoutes);
api.use("/users", userRoutes);
api.use("/roles", roleRoutes);
api.use("/devices", devicesRoutes);
api.use("/appointments", appointmentsRoutes);
api.use("/clinicals", clinicalRoutes);
api.use("/ecg_sessions", ecgSessionsRoutes);
api.use("/ecg_readings", ecgReadingsRoutes);
api.use("/alerts", alertsRoutes);
api.use("/notes", notesRoutes);

export default api;
