import { Router } from "express";
import {
  createECGSessionController,
  getAllECGSessionsController,
  getECGSessionByIdController,
  updateECGSessionController,
  deleteECGSessionController,
} from "../controllers/ecgSessions.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createECGSessionController);
r.get("/getAll", requireAuth, getAllECGSessionsController);
r.get("/get/:id", requireAuth, getECGSessionByIdController);
r.put("/update", requireAuth, updateECGSessionController);
r.delete("/delete/:id", requireAuth, deleteECGSessionController);

export default r;
