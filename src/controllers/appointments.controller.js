// src/controllers/appointments.controller.js
import { ok, created, badReq, notFound, serverErr } from "../_helpers/response_data.js";
import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from "../services/appointments.service.js";

export async function createAppointmentController(req, res) {
  try {
    const appointment = await createAppointment(req.body);
    return created(res, { appointment });
  } catch (e) {
    if (e.message === "FIELDS_REQUIRED") return badReq(res, e.message);
    if (e.message === "USER_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}

export async function getAllAppointmentsController(_req, res) {
  try {
    const appointments = await getAllAppointments();
    return ok(res, { appointments });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function getAppointmentByIdController(req, res) {
  try {
    const appt = await getAppointmentById(req.params.id);
    if (!appt) return notFound(res, "APPOINTMENT_NOT_FOUND");
    return ok(res, { appointment: appt });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function updateAppointmentController(req, res) {
  try {
    const appt = await updateAppointment(req.body);
    return ok(res, { appointment: appt });
  } catch (e) {
    if (e.message === "ID_REQUIRED") return badReq(res, e.message);
    if (e.message === "APPOINTMENT_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}

export async function deleteAppointmentController(req, res) {
  try {
    await deleteAppointment(req.params.id);
    return ok(res, { message: "APPOINTMENT_DELETED" });
  } catch (e) {
    if (e.message === "APPOINTMENT_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}
