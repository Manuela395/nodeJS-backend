import { Router } from "express";
import {
  createDeviceController,
  updateDeviceController,
  getAllDevicesController,
  getDeviceByIdController,
  deleteDeviceController,
} from "../controllers/devices.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js"; // proteger rutas si quieres

const r = Router();

// Crear dispositivo
r.post("/create", requireAuth, createDeviceController);

// Editar dispositivo
r.put("/update", requireAuth, updateDeviceController);

// Obtener todos
r.get("/getAll", requireAuth, getAllDevicesController);

// Obtener por id
r.get("/get/:id", requireAuth, getDeviceByIdController);

// Eliminar por id
r.delete("/delete/:id", requireAuth, deleteDeviceController);

export default r;
