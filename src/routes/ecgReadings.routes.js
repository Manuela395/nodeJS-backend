import { Router } from "express";
import {
  createECGReadingController,
  getAllECGReadingsController,
  getECGReadingByIdController,
  updateECGReadingController,
  deleteECGReadingController,
} from "../controllers/ecgReadings.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { checkRole } from "../middleware/roles.middleware.js";

const router = Router();

// Todas las rutas de lecturas ECG requieren un token válido y rol de 'doc'
router.use(verifyToken, checkRole(["doc"]));

router.post("/register", createECGReadingController);
router.get("/", getAllECGReadingsController);
router.get("/:id", getECGReadingByIdController);
router.put("/:id", updateECGReadingController);
router.delete("/:id", deleteECGReadingController);

export default router;
