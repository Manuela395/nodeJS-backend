// src/routes/notes.routes.js
import { Router } from "express";
import {
  createNoteController,
  getAllNotesController,
  updateNoteController,
  deleteNoteController,
} from "../controllers/notes.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const r = Router();
r.post("/create", requireAuth, createNoteController);
r.get("/getAll", requireAuth, getAllNotesController);
r.put("/update", requireAuth, updateNoteController);
r.delete("/delete/:id", requireAuth, deleteNoteController);

export default r;
