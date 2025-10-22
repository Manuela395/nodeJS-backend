import { DataTypes } from "sequelize";
 
export default (sequelize) => {
  const User = sequelize.define(
    "user",
    {
      id: {
        type: DataTypes.UUID,   // crea un id aleatorio
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING(120), allowNull: false },
      identification: {
        type: DataTypes.STRING(60),
        allowNull: false,
        unique: true,
      },
      email: { type: DataTypes.STRING(160), allowNull: false, unique: true },
      password_hash: { type: DataTypes.STRING(200), allowNull: false },
      is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    },
    { tableName: "users" }
  );
 
  return User;
};