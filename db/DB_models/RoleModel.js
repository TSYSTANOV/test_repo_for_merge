const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { ProjectUserRoleModel } = require("./ProjectUserRole");

const RoleModel = sequelize.define(
  "Role",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    role: {
      type: DataTypes.STRING,
    },
  },
  {
    timestamps: false,
    tableName: "Roles",
  },
);

RoleModel.hasMany(ProjectUserRoleModel, { foreignKey: "roleId" });
ProjectUserRoleModel.belongsTo(RoleModel, { foreignKey: "roleId" });

module.exports = { RoleModel };
