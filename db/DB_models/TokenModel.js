const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");

const TokenModel = sequelize.define(
  "Token",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    refreshToken: {
      type: DataTypes.STRING,
    },
    userId: {
      type: DataTypes.UUID,
    },
  },
  {
    timestamps: false,
    tableName: "Tokens",
  },
);

module.exports = { TokenModel };
