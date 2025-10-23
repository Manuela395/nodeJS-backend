import { compare } from "../_helpers/password.js";
import { sign } from "../_helpers/jwt.js";
import { findByLogin } from "./users.service.js";

export async function loginService({ login, password }) {
  const user = await findByLogin(login);
  if (!user) throw new Error("INVALID_CREDENTIALS");

  // Asegúrate de que el campo se llame exactamente como en tu modelo:
  const ok = await compare(password, user.password_hash);
  if (!ok) throw new Error("INVALID_CREDENTIALS");

  const payload = {
    id: user.id,
    email: user.email,
    identification: user.identification,
    name: user.name,
    roles: user.roles?.map?.((r) => r.code) || [],
  };

  const token = sign(payload);

  // Crear una versión segura del usuario sin contraseña
  const safe = typeof user.toJSON === "function" ? user.toJSON() : { ...user };
  delete safe.password_hash;

  if (safe.roles?.forEach) {
    safe.roles.forEach((r) => {
      if (r?.UserRole) delete r.UserRole;
    });
  }

  // Aquí estaba el error: usar 'safe' en lugar de 'base'
  return { token, user: safe };
}
