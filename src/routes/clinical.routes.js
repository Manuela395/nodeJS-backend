import { Router } from "express";
import {
  createClinicalController,
  getAllClinicalsController,
  getClinicalByIdController,
  updateClinicalController,
  deleteClinicalController,
} from "../controllers/clinical.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requiredAuth, createClinicalController);
r.get("/getAll", requiredAuth, getAllClinicalsController);
r.get("/get/:id", requiredAuth, getClinicalByIdController);
r.put("/update", requiredAuth, updateClinicalController);
r.delete("/delete/:id", requiredAuth, deleteClinicalController);

export default r;
