const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");

const UserTelegramModel = sequelize.define(
  "UserTelegram",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    telegramId: {
      type: DataTypes.STRING,
    },
    userId: {
      type: DataTypes.UUID,
    },
    createdTokenAt: {
      type: DataTypes.DATE,
    },
    expiresTokenAt: {
      type: DataTypes.DATE,
    },
    inviteToken: {
      type: DataTypes.STRING,
    },
    authorizedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    timestamps: false,
    tableName: "UserTelegrams",
  },
);

module.exports = { UserTelegramModel };
