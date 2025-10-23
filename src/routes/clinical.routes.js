import { Router } from "express";
import {
  createClinicalController,
  getAllClinicalsController,
  getClinicalByIdController,
  updateClinicalController,
  deleteClinicalController,
} from "../controllers/clinical.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createClinicalController);
r.get("/getAll", requireAuth, getAllClinicalsController);
r.get("/get/:id", requireAuth, getClinicalByIdController);
r.put("/update", requireAuth, updateClinicalController);
r.delete("/delete/:id", requireAuth, deleteClinicalController);

export default r;
