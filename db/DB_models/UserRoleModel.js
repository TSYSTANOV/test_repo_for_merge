const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { UserModel } = require("./UserModel");

const UserRoleModel = sequelize.define(
  "UserRole",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    roleId: {
      type: DataTypes.UUID,
    },
    userId: {
      type: DataTypes.UUID,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["userId", "roleId"],
      },
    ],
    timestamps: false,
    tableName: "UserRoles",
  },
);

module.exports = { UserRoleModel };
