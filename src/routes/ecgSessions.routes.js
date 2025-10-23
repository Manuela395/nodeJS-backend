import { Router } from "express";
import {
  createECGSessionController,
  getAllECGSessionsController,
  getECGSessionByIdController,
  updateECGSessionController,
  deleteECGSessionController,
} from "../controllers/ecgSessions.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requiredAuth, createECGSessionController);
r.get("/getAll", requiredAuth, getAllECGSessionsController);
r.get("/get/:id", requiredAuth, getECGSessionByIdController);
r.put("/update", requiredAuth, updateECGSessionController);
r.delete("/delete/:id", requiredAuth, deleteECGSessionController);

export default r;
