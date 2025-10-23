import { Appointment } from "../models/index.js";

// Obtener todas las citas
export async function getAllAppointments() {
  return await Appointment.findAll();
}

// Obtener una cita por ID
export async function getAppointmentById(id) {
  return await Appointment.findByPk(id);
}

// Crear una cita
export async function createAppointment(data) {
  return await Appointment.create(data);
}

// Actualizar una cita
export async function updateAppointment(id, data) {
  const appointment = await Appointment.findByPk(id);
  if (!appointment) return null;
  await appointment.update(data);
  return appointment;
}

// Eliminar una cita
export async function deleteAppointment(id) {
  const appointment = await Appointment.findByPk(id);
  if (!appointment) return null;
  await appointment.destroy();
  return appointment;
}
