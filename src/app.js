// src/app.js
import express from "express";
import dotenv from "dotenv";
import { corsConfig } from "./_config/cors.js";
import apiRoutes from "./routes/index.routes.js";
import { sequelize, Role } from "./models/index.js";
 
dotenv.config();
 
const app = express();
 
// Middlewares
app.use(corsConfig);
app.use(express.json());
 
// Healthcheck
//app.get("/health", (_req, res) => res.json({ ok: true, service: "auth-api" }));
 
// Rutas API
app.use("/api", apiRoutes);
 
// Conexión DB + Semilla de roles en arranque (solo dev)
(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB conectada");
 
    if (
      process.env.NODE_ENV !== "production" 
    ) {
      // Si aún no tienes las tablas creadas, puedes descomentar:
      await sequelize.sync();
 
      await Role.findOrCreate({
        where: { code: "user" },
        defaults: { name: "Usuario" },
      });
      await Role.findOrCreate({
        where: { code: "admin" },
        defaults: { name: "Administrador" },
      });
      console.log("Roles sembrados (arranque)");
    }
  } catch (e) {
    console.error("DB error conexión:", e.message);
  }
})();
 
export default app;