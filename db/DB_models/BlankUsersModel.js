const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");

const BlankUsersModel = sequelize.define(
  "BlankUser",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    blankId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: "BlankUsers",
  },
);

module.exports = { BlankUsersModel };
