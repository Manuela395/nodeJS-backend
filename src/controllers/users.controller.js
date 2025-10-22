import { created, badReq, conflict, serverErr } from "../_helpers/response_data.js";
import { registerSchema } from "../_helpers/validators.js";
import { createUser } from "../services/users.service.js";
 
export async function registerController(req, res) {
  try {
    const { value, error } = registerSchema.validate(req.body, { abortEarly: false });
    if (error) return badReq(res, "VALIDATION", error.details);
    const user = await createUser(value);
    return created(res, { user });
  } catch (e) {
    if (e.message === "USER_EXISTS") return conflict(res, "USER_EXISTS");
    return serverErr(res, e);
  }
}