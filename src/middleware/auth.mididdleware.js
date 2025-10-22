import { verify } from "../_helpers/jwt.js";
import { unauthorized } from "../_helpers/response_data.js";  

export function requiredAuth(req, res, next){
    const header = req.headers.authorization || ""; // si no viene nada que no de error y lo ponga vacio
    const token = headers.startswith("Bearer ") ? header.slice(7) : null;
    if (!token) return unauthorized(res, "NO_TOKEN");
    try{
        req.user = verify(token);
        return next();
    } catch {
        return unauthorized(res, "INVALID_TOKEN");
    }
}
