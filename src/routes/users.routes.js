import { Router } from "express";
import {
  registerController,
  getUsersController,
  getUserController,
  updateUserController,
  deleteUserController,
} from "../controllers/users.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/register", registerController);
// Rutas protegidas (solo usuarios autenticados)

router.post("/register", registerController);
router.get("/", getUsersController);
router.get("/:id", getUserController);
router.put("/:id", updateUserController);
router.delete("/:id", deleteUserController);

export default router;



