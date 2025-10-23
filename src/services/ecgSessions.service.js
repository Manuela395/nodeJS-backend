// src/services/ecgSessions.service.js
import { ECGSession, Device, ClinicalRegister, Appointment } from "../models/index.js";

export async function createECGSession({ appointment_id, clinical_register_id, device_id, sampling_Hz = 250, lead_config = "3-lead" }) {
  if (!appointment_id || !clinical_register_id || !device_id) throw new Error("FIELDS_REQUIRED");

  const appt = await Appointment.findByPk(appointment_id);
  if (!appt) throw new Error("APPOINTMENT_NOT_FOUND");
  const clinical = await ClinicalRegister.findByPk(clinical_register_id);
  if (!clinical) throw new Error("CLINICAL_NOT_FOUND");
  const device = await Device.findByPk(device_id);
  if (!device) throw new Error("DEVICE_NOT_FOUND");

  const s = await ECGSession.create({
    appointment_id,
    clinical_register_id,
    device_id,
    sampling_Hz,
    lead_config,
  });
  return s.toJSON();
}

export async function getAllECGSessions() {
  return (await ECGSession.findAll({ order: [["id","ASC"]] })).map((s) => s.toJSON());
}

export async function getECGSessionById(id) {
  const s = await ECGSession.findByPk(id);
  return s ? s.toJSON() : null;
}

export async function updateECGSession({ id, ...payload }) {
  if (!id) throw new Error("ID_REQUIRED");
  const s = await ECGSession.findByPk(id);
  if (!s) throw new Error("ECG_SESSION_NOT_FOUND");
  Object.assign(s, payload);
  await s.save();
  return s.toJSON();
}

export async function deleteECGSession(id) {
  const s = await ECGSession.findByPk(id);
  if (!s) throw new Error("ECG_SESSION_NOT_FOUND");
  await s.destroy();
  return true;
}
