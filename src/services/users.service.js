import { User, Role } from "../models/index.js";
import { hash } from "../_helpers/password.js";
import { Op } from "sequelize";

export async function createUser({
  name,
  identification,
  email,
  password,
  roles = ["user"],
}) {
  const exists = await User.findOne({
    where: { [Op.or]: [{ email: email.toLowerCase() }, { identification }] },
  });
  if (exists) throw new Error("USER_EXISTS");

  const password_hash = await hash(password);
  const user = await User.create({
    name,
    identification,
    email: email.toLowerCase(),
    password_hash,
  });
  const roleRows = await Role.findAll({ where: { code: roles } });
  await user.setRoles(roleRows);
  
  const safe = typeof user.toJSON === "function" ? user.toJSON() : { ...user };

  delete safe.password_hash;
  return safe;
}

export async function findByLogin(login) {
  login = String(login).toLowerCase();
  return User.findOne({
    where: {
      [Op.or]: [{ email: login }, { identification: login }],
    },
    include: [{ model: Role, as: "roles", through: { attributes: [] } }],
  });
}