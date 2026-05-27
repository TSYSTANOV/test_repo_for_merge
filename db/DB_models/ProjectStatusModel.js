const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { ProjectModel } = require("./ProjectModel");

const ProjectStatusModel = sequelize.define(
  "ProjectStatus",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: "ProjectStatuses",
  },
);

ProjectStatusModel.hasMany(ProjectModel, {
  foreignKey: "projectStatusId",
  as: "projects",
});
ProjectModel.belongsTo(ProjectStatusModel, {
  foreignKey: "projectStatusId",
  as: "status",
});

module.exports = { ProjectStatusModel };
