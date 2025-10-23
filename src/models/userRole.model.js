import { DataTypes } from "sequelize";

export default (sequelize) => {
  const UserRole = sequelize.define(
    "user_role",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: {
        type: DataTypes.UUID, // coincide con User.id que usas como UUID
        allowNull: false,
      },
      role_id: {
        type: DataTypes.INTEGER, // coincide con Role.id (presumiblemente integer)
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "user_roles",
      timestamps: false, // si manejas created_at/updated_at manualmente
      underscored: true,
    }
  );

  return UserRole;
};
