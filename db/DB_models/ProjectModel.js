const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { ProjectGroupsModel } = require("./ProjectGroups");
const { RoleModel } = require("./RoleModel");
const { ProjectUserRoleModel } = require("./ProjectUserRole");

const ProjectModel = sequelize.define(
  "Project",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    projectStatusId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: "Projects",
    indexes: [{ fields: ["createdBy"] }, { fields: ["projectStatusId"] }],
  },
);

ProjectModel.hasMany(ProjectGroupsModel, {
  foreignKey: "projectId",
  as: "groups",
});
ProjectGroupsModel.belongsTo(ProjectModel, {
  foreignKey: "projectId",
  as: "project",
});

ProjectModel.hasMany(ProjectUserRoleModel, {
  foreignKey: "projectId",
  as: "users",
});
ProjectUserRoleModel.belongsTo(ProjectModel, {
  foreignKey: "projectId",
  as: "project",
});

module.exports = { ProjectModel };
