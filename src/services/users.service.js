import { User, Role } from "../models/index.js";
import { hash } from "../_helpers/password.js";

// Crear usuario con rol asignado
export async function createUser(data) {
  const { name, identification, email, password, roles } = data;

  // Validar existencia de usuario
  const existingUser = await User.findOne({
    where: { email },
  });
  if (existingUser) throw new Error("USER_EXISTS");

const role = await Role.findOne({ where: { code: roles[0] } });
if (!role) throw new Error("ROLE_NOT_FOUND");

const user = await User.create({
  role_id: role.id,
  name,
  identification,
  email,
  password_hash,
  is_active: true,
});

  // Asignar roles (por código)
  if (roles && roles.length > 0) {
    const roleRecords = await Role.findAll({
      where: { code: roles },
    });
    await user.addRoles(roleRecords);
  }

  return user;
}

// Listar todos los usuarios con roles
export async function getAllUsers() {
  const users = await User.findAll({
    include: {
      model: Role,
      attributes: ["id", "code", "name"],
      through: { attributes: [] },
    },
    attributes: [
      "id",
      "name",
      "email",
      "identification",
      "is_active",
      "createdAt",
      "updatedAt",
    ],
  });
  return users;
}

// Buscar usuario por id
export async function getUserById(id) {
  const user = await User.findByPk(id, {
    include: {
      model: Role,
      attributes: ["id", "code", "name"],
      through: { attributes: [] },
    },
  });
  if (!user) throw new Error("USER_NOT_FOUND");
  return user;
}

// Actualizar usuario
export async function updateUser(id, data) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("USER_NOT_FOUND");

  await user.update(data);

  // Actualizar roles si vienen en el request
  if (data.roles && data.roles.length > 0) {
    const roles = await Role.findAll({ where: { code: data.roles } });
    await user.setRoles(roles);
  }

  return user;
}

// Eliminar usuario
export async function deleteUser(id) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("USER_NOT_FOUND");

  await user.destroy();
  return true;
}
