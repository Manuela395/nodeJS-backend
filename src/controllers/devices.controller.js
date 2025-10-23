// src/controllers/devices.controller.js
import { created, ok, badReq, conflict, serverErr, notFound } from "../_helpers/response_data.js";
import {
  createDevice,
  updateDevice,
  getAllDevices,
  getDeviceById,
  deleteDevice,
} from "../services/devices.service.js";

export async function createDeviceController(req, res) {
  try {
    const data = req.body;
    const device = await createDevice(data);
    return created(res, { device });
  } catch (e) {
    if (e.message === "DEVICE_EXISTS") return conflict(res, "DEVICE_EXISTS");
    if (e.message === "DEVICE_ID_REQUIRED" || e.message === "NAME_REQUIRED" || e.message === "FIRMWARE_REQUIRED")
      return badReq(res, e.message);
    return serverErr(res, e);
  }
}

export async function updateDeviceController(req, res) {
  try {
    const data = req.body;
    const device = await updateDevice(data);
    return ok(res, { device });
  } catch (e) {
    if (e.message === "ID_REQUIRED") return badReq(res, e.message);
    if (e.message === "DEVICE_NOT_FOUND") return notFound(res, "DEVICE_NOT_FOUND");
    if (e.message === "DEVICE_ID_CONFLICT") return conflict(res, "DEVICE_ID_CONFLICT");
    return serverErr(res, e);
  }
}

export async function getAllDevicesController(req, res) {
  try {
    const devices = await getAllDevices();
    return ok(res, { devices });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function getDeviceByIdController(req, res) {
  try {
    const id = req.params.id;
    const device = await getDeviceById(id);
    if (!device) return notFound(res, "DEVICE_NOT_FOUND");
    return ok(res, { device });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function deleteDeviceController(req, res) {
  try {
    const id = req.params.id;
    await deleteDevice(id);
    return ok(res, { message: "DEVICE_DELETED" });
  } catch (e) {
    if (e.message === "DEVICE_NOT_FOUND") return notFound(res, "DEVICE_NOT_FOUND");
    if (e.message === "DEVICE_IN_USE") return conflict(res, "DEVICE_IN_USE");
    return serverErr(res, e);
  }
}
