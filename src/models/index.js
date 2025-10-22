import { sequelize } from "../_config/database.js";
import UserModel from "./user.model.js";
import RoleModel from "./role.model.js";
import UserRoleModel from "./userRole.model.js";

export const User = UserModel(sequelize);
export const Role = RoleModel(sequelize);
export const UserRole = UserRoleModel(sequelize);

User.belongsToMany(Role, { through: UserRole, foreingKey: 'user_id' });
Role.belongsToMany(User, { through: UserRole, foreingKey: 'role_id' });

export { sequelize };