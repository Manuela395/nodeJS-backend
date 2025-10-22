import { Router } from "express";
import authRoutes from "./auth.routes.js";
//import devRoutes from "/dev.routes.js";


const api = Router();
api.use("/auth", authRoutes);
//api.use("/dev", devRoutes);

export default api;