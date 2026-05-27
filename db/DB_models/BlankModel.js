const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { UserModel } = require("./UserModel");
const { BlankUsersModel } = require("./BlankUsersModel");

const BlankModel = sequelize.define(
  "BlankModel",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    workDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    blankStatusId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdById: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    approvedById: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: "BlankModels",
  },
);

UserModel.belongsToMany(BlankModel, {
  through: BlankUsersModel,
  foreignKey: "userId",
  otherKey: "blankId",
  as: "blanks",
});
BlankModel.belongsToMany(UserModel, {
  through: BlankUsersModel,
  foreignKey: "blankId",
  otherKey: "userId",
  as: "users",
});

module.exports = { BlankModel };
