import { ECGSession, ClinicalRegister, Appointment, Device } from "../models/index.js";

export async function getAllECGSessions() {
  return await ECGSession.findAll({ include: [ClinicalRegister, Appointment, Device] });
}

export async function getECGSessionById(id) {
  const s = await ECGSession.findByPk(id);
  if (!s) throw new Error("NOT_FOUND");
  return s;
}

export async function createECGSession(data) {
  return await ECGSession.create(data);
}

export async function updateECGSession(id, data) {
  const s = await getECGSessionById(id);
  await s.update(data);
  return s;
}

export async function deleteECGSession(id) {
  const s = await getECGSessionById(id);
  await s.destroy();
  return true;
}

