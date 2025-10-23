import { verify } from "../_helpers/jwt.js";
import { unauthorized } from "../_helpers/response_data.js";

// Middleware para verificar JWT
export function requiredAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";

    // El token debe venir como: "Bearer <token>"
    if (!header.startsWith("Bearer ")) {
      return unauthorized(res, "NO_TOKEN");
    }

    const token = header.split(" ")[1];
    if (!token) return unauthorized(res, "NO_TOKEN");

    // Verificar token JWT
    const decoded = verify(token);
    req.user = decoded;

    return next();
  } catch (err) {
    return unauthorized(res, "INVALID_TOKEN");
  }
}


