import { verify } from "../_helpers/jwt.js";
import { unauthorized } from "../_helpers/response_data.js";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) return unauthorized(res, "NO_TOKEN");

  try {
    req.user = verify(token);
    return next();
  } catch {
    return unauthorized(res, "INVALID_TOKEN");
  }
}

