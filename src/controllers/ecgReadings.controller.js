import { ok, created, badReq, notFound, serverErr } from "../_helpers/response_data.js";
import {
  createECGReading,
  getAllECGReadings,
  getECGReadingById,
  updateECGReading,
  deleteECGReading,
} from "../services/ecgReadings.service.js";

export async function createECGReadingController(req, res) {
  try {
    const r = await createECGReading(req.body);
    return created(res, { ecg_reading: r });
  } catch (e) {
    if (["SESSION_ID_REQUIRED","DATA_REQUIRED"].includes(e.message)) return badReq(res, e.message);
    if (e.message === "ECG_SESSION_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}

export async function getAllECGReadingsController(_req, res) {
  try {
    const readings = await getAllECGReadings();
    return ok(res, { ecg_readings: readings });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function getECGReadingByIdController(req, res) {
  try {
    const r = await getECGReadingById(req.params.id);
    if (!r) return notFound(res, "ECG_READING_NOT_FOUND");
    return ok(res, { ecg_reading: r });
  } catch (e) {
    return serverErr(res, e);
  }
}

export async function updateECGReadingController(req, res) {
  try {
    const r = await updateECGReading(req.body);
    return ok(res, { ecg_reading: r });
  } catch (e) {
    if (e.message === "ID_REQUIRED") return badReq(res, e.message);
    if (e.message === "ECG_READING_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}

export async function deleteECGReadingController(req, res) {
  try {
    await deleteECGReading(req.params.id);
    return ok(res, { message: "ECG_READING_DELETED" });
  } catch (e) {
    if (e.message === "ECG_READING_NOT_FOUND") return notFound(res, e.message);
    return serverErr(res, e);
  }
}
