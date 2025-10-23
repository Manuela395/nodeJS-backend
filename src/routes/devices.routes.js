import { Router } from "express";
import {
  listDevices,
  getDevice,
  createDeviceController,
  updateDeviceController,
  deleteDeviceController,
} from "../controllers/devices.controller.js";
import { requiredAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", requiredAuth, listDevices);
router.get("/:id", requiredAuth, getDevice);
router.post("/", requiredAuth, createDeviceController);
router.put("/:id", requiredAuth, updateDeviceController);
router.delete("/:id", requiredAuth, deleteDeviceController);

export default router;

