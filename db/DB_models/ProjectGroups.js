const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");

const ProjectGroupsModel = sequelize.define(
  "ProjectGroup",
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
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: "ProjectGroups",
    indexes: [
      {
        fields: ["projectId"],
      },
    ],
  },
);

module.exports = { ProjectGroupsModel };
