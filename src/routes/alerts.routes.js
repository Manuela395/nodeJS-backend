import { Router } from "express";
import {
  createAlertController,
  getAllAlertsController,
  updateAlertController,
  deleteAlertController,
} from "../controllers/alerts.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createAlertController);
r.get("/getAll", requireAuth, getAllAlertsController);
r.put("/update", requireAuth, updateAlertController);
r.delete("/delete/:id", requireAuth, deleteAlertController);

export default r;
