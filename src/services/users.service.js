import { Op } from "sequelize";
import { User, Role } from "../models/index.js";
import { hash } from "../_helpers/password.js";

// 🔹 Crear usuario con rol asignado
export async function createUser(data) {
  const { name, last_name, gender, birthdate, phone, identification, email, password, roles } = data;

  // Validar si ya existe un usuario con el mismo email o identificación
  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ email }, { identification }],
    },
  });
  if (existingUser) throw new Error("USER_EXISTS");

  // Buscar rol principal
  const role = await Role.findOne({ where: { code: roles[0] } });
  if (!role) throw new Error("ROLE_NOT_FOUND");

  // Encriptar contraseña
  const password_hash = await hash(password);

  // Crear usuario
  const newUser = await User.create({
    role_id: role.id,
    name,
    last_name,
    gender,
    birthdate,
    phone,
    identification,
    email,
    password_hash,
    is_active: true,
  });

  // 🔸 Ya no se usa addRoles(), porque ahora el rol principal se asigna vía role_id.
  // Si en el futuro quisieras múltiples roles, podrías reactivar esta parte con un join table.

  return newUser;
}

// 🔹 Buscar usuario por login
export async function findByLogin(login) {
  return await User.findOne({
    where: {
      [Op.or]: [{ email: login }, { identification: login }],
    },
    include: [
      {
        model: Role,
        as: "role",
        attributes: ["id", "code", "name"],
      },
    ],
  });
}

// 🔹 Listar todos los usuarios
export async function getAllUsers() {
  const users = await User.findAll({
    include: {
      model: Role,
      as: "role",
      attributes: ["id", "code", "name"],
    },
    attributes: [
      "id",
      "name",
      "last_name",
      "gender",
      "birthdate",
      "phone",
      "email",
      "identification",
      "is_active",
      "createdAt",
      "updatedAt",
    ],
  });
  return users;
}

// 🔹 Buscar usuario por ID
export async function getUserById(id) {
  const user = await User.findByPk(id, {
    include: {
      model: Role,
      as: "role",
      attributes: ["id", "code", "name"],
    },
  });
  if (!user) throw new Error("USER_NOT_FOUND");
  return user;
}

// 🔹 Actualizar usuario
export async function updateUser(id, data) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("USER_NOT_FOUND");

  // Si se envía un nuevo rol
  if (data.roles && data.roles.length > 0) {
    const role = await Role.findOne({ where: { code: data.roles[0] } });
    if (role) data.role_id = role.id;
  }

  await user.update(data);
  return user;
}

// 🔹 Eliminar usuario
export async function deleteUser(id) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("USER_NOT_FOUND");

  await user.destroy();
  return true;
}
