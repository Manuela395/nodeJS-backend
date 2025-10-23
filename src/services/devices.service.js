// src/services/devices.service.js
import { Device } from "../models/index.js";
import { Op } from "sequelize";

/*
  Service layer para devices.
  -> Devuelve promesas / objetos con errores mediante throw
  -> Los controllers capturan errores y usan response_data para responder
*/

export async function createDevice({ device_id, name, firmware }) {
  // validaciones básicas
  if (!device_id) throw new Error("DEVICE_ID_REQUIRED");
  if (!name) throw new Error("NAME_REQUIRED");
  if (!firmware) throw new Error("FIRMWARE_REQUIRED");

  // existe dispositivo con ese device_id?
  const exists = await Device.findOne({ where: { device_id } });
  if (exists) throw new Error("DEVICE_EXISTS");

  const device = await Device.create({
    device_id,
    name,
    firmware,
  });

  return device.toJSON();
}

export async function updateDevice({ id, device_id, name, firmware }) {
  if (!id) throw new Error("ID_REQUIRED");

  const device = await Device.findByPk(id);
  if (!device) throw new Error("DEVICE_NOT_FOUND");

  // si se cambia device_id validar unicidad
  if (device_id && device_id !== device.device_id) {
    const conflict = await Device.findOne({ where: { device_id } });
    if (conflict) throw new Error("DEVICE_ID_CONFLICT");
    device.device_id = device_id;
  }

  if (name !== undefined) device.name = name;
  if (firmware !== undefined) device.firmware = firmware;

  await device.save();
  return device.toJSON();
}

export async function getAllDevices() {
  const devices = await Device.findAll({ order: [["id", "ASC"]] });
  return devices.map((d) => d.toJSON());
}

export async function getDeviceById(id) {
  const device = await Device.findByPk(id);
  if (!device) return null;
  return device.toJSON();
}

export async function deleteDevice(id) {
  const device = await Device.findByPk(id);
  if (!device) throw new Error("DEVICE_NOT_FOUND");

  try {
    await device.destroy(); // si existe FK con onDelete: RESTRICT, fallará y atrapamos error
    return true;
  } catch (e) {
    // Detectar error de integridad referencial (Postgres): 'SequelizeForeignKeyConstraintError'
    if (e.name === "SequelizeForeignKeyConstraintError") {
      throw new Error("DEVICE_IN_USE"); // mensaje legible para controller
    }
    throw e;
  }
}
