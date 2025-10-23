import { Router } from "express";
import {
  createECGReadingController,
  getAllECGReadingsController,
  getECGReadingByIdController,
  updateECGReadingController,
  deleteECGReadingController,
} from "../controllers/ecgReadings.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createECGReadingController);
r.get("/getAll", requireAuth, getAllECGReadingsController);
r.get("/get/:id", requireAuth, getECGReadingByIdController);
r.put("/update", requireAuth, updateECGReadingController);
r.delete("/delete/:id", requireAuth, deleteECGReadingController);

export default r;
