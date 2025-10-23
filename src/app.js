// src/app.js
import express from "express";
import dotenv from "dotenv";
import { corsConfig } from "./_config/cors.js";
import apiRoutes from "./routes/index.routes.js";
import { sequelize, Role, User } from "./models/index.js";
import { hash } from "./_helpers/password.js";

dotenv.config();

const app = express();

// Middlewares
app.use(corsConfig);
app.use(express.json());

// Healthcheck opcional
app.get("/health", (_req, res) =>
  res.json({ ok: true, service: "ecg-monitoring-system" })
);

//Rutas API
app.use("/api", apiRoutes);

// Inicialización de base de datos y semilla
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos establecida");

    if (process.env.NODE_ENV !== "production") {
      await sequelize.sync();
      console.log("Tablas sincronizadas correctamente");

      // Roles base del sistema
      const rolesSeed = [
        { code: "admin", name: "Administrador del sistema" },
        { code: "admin_aux", name: "Auxiliar administrativo" },
        { code: "doctor", name: "Doctor" },
        { code: "user", name: "Paciente (sin acceso web)" },
      ];

      for (const role of rolesSeed) {
        await Role.findOrCreate({
          where: { code: role.code },
          defaults: { name: role.name },
        });
      }
      console.log("Roles base creados o actualizados");

      // Crear el primer usuario admin automáticamente
      const adminEmail = process.env.ADMIN_EMAIL || "admin@ecg-system.com";
      const adminPass = process.env.ADMIN_PASS || "admin123";
      const adminIdent = process.env.ADMIN_IDENT || "000001";

      const [adminUser, created] = await User.findOrCreate({
        where: { email: adminEmail },
        defaults: {
          name: "Administrador Principal",
          identification: adminIdent,
          password_hash: await hash(adminPass),
          is_active: true,
        },
      });

      const adminRole = await Role.findOne({ where: { code: "admin" } });

      if (created) {
        await adminUser.addRole(adminRole);
        console.log(`Usuario admin inicial creado: ${adminEmail}`);
      } else {
        console.log(`Usuario admin ya existente: ${adminEmail}`);
      }
    }
  } catch (e) {
    console.error("Error de conexión o inicialización:", e.message);
  }
})();

export default app;
