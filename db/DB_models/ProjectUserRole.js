const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");

const ProjectUserRoleModel = sequelize.define(
  "ProjectUserRole",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: "ProjectUserRoles",
    indexes: [
      { fields: ["roleId"] },
      { fields: ["userId"] },
      { fields: ["projectId"] },
    ],
  },
);

UserMo;

module.exports = { ProjectUserRoleModel };
