// src/services/clinical.service.js
import { ClinicalRegister, Appointment } from "../models/index.js";

export async function createClinical({ appointment_id, smoker, drinker, congenital_diseases, allergies, height_cm, weight_kg, practice_sport, consult_type }) {
  if (!appointment_id) throw new Error("APPOINTMENT_ID_REQUIRED");
  const appt = await Appointment.findByPk(appointment_id);
  if (!appt) throw new Error("APPOINTMENT_NOT_FOUND");

  const clinical = await ClinicalRegister.create({
    appointment_id,
    smoker,
    drinker,
    congenital_diseases,
    allergies,
    height_cm,
    weight_kg,
    practice_sport,
    consult_type,
  });
  return clinical.toJSON();
}

export async function getAllClinicals() {
  return (await ClinicalRegister.findAll({ order: [["id","ASC"]] })).map((c) => c.toJSON());
}

export async function getClinicalById(id) {
  const c = await ClinicalRegister.findByPk(id);
  return c ? c.toJSON() : null;
}

export async function updateClinical({ id, ...payload }) {
  if (!id) throw new Error("ID_REQUIRED");
  const c = await ClinicalRegister.findByPk(id);
  if (!c) throw new Error("CLINICAL_NOT_FOUND");
  Object.assign(c, payload);
  await c.save();
  return c.toJSON();
}

export async function deleteClinical(id) {
  const c = await ClinicalRegister.findByPk(id);
  if (!c) throw new Error("CLINICAL_NOT_FOUND");
  await c.destroy();
  return true;
}
