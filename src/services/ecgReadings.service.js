import { ECGReading, ECGSession } from "../models/index.js";

export async function createECGReading({ ecg_session_id, data }) {
  if (!ecg_session_id) throw new Error("SESSION_ID_REQUIRED");
  if (data === undefined) throw new Error("DATA_REQUIRED");

  const s = await ECGSession.findByPk(ecg_session_id);
  if (!s) throw new Error("ECG_SESSION_NOT_FOUND");

  // Nota: validación duración (<10s) depende del cliente; aquí asumimos que el cliente
  // crea una lectura por segmento. Puedes añadir timestamp/length si lo deseas.

  const r = await ECGReading.create({ ecg_session_id, data });
  return r.toJSON();
}

export async function getAllECGReadings() {
  return (await ECGReading.findAll({ order: [["id","ASC"]] })).map((r) => r.toJSON());
}

export async function getECGReadingById(id) {
  const r = await ECGReading.findByPk(id);
  return r ? r.toJSON() : null;
}

export async function updateECGReading({ id, data }) {
  if (!id) throw new Error("ID_REQUIRED");
  const r = await ECGReading.findByPk(id);
  if (!r) throw new Error("ECG_READING_NOT_FOUND");
  if (data !== undefined) r.data = data;
  await r.save();
  return r.toJSON();
}

export async function deleteECGReading(id) {
  const r = await ECGReading.findByPk(id);
  if (!r) throw new Error("ECG_READING_NOT_FOUND");
  await r.destroy();
  return true;
}
