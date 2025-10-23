import { Router } from "express";
import {
  createECGReadingController,
  getAllECGReadingsController,
  getECGReadingByIdController,
  updateECGReadingController,
  deleteECGReadingController,
} from "../controllers/ecgReadings.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requiredAuth, createECGReadingController);
r.get("/getAll", requiredAuth, getAllECGReadingsController);
r.get("/get/:id", requiredAuth, getECGReadingByIdController);
r.put("/update", requiredAuth, updateECGReadingController);
r.delete("/delete/:id", requiredAuth, deleteECGReadingController);

export default r;
