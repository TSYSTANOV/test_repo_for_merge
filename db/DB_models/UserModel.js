const { DataTypes } = require("sequelize");
const { sequelize } = require("../main");
const { TokenModel } = require("./TokenModel");
const { UserTelegramModel } = require("./UserTelegramModel");
const { RoleModel } = require("./RoleModel");
const { UserRoleModel } = require("./UserRoleModel");
const { ProjectUserRoleModel } = require("./ProjectUserRole");

const UserModel = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    password: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
    },
  },
  {
    timestamps: false,
    tableName: "Users",
  },
);

UserModel.hasMany(TokenModel, { foreignKey: "userId", as: "tokens" });
TokenModel.belongsTo(UserModel, { foreignKey: "userId", as: "users" });

UserModel.hasMany(UserTelegramModel, {
  foreignKey: "userId",
  as: "telegramInfo",
});
UserTelegramModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "users",
});

UserModel.belongsToMany(RoleModel, {
  through: UserRoleModel,
  foreignKey: "userId",
  otherKey: "roleId",
  as: "roles",
});
RoleModel.belongsToMany(UserModel, {
  through: UserRoleModel,
  foreignKey: "roleId",
  otherKey: "userId",
  as: "users",
});

UserModel.hasMany(ProjectUserRoleModel, { foreignKey: "userId" });
ProjectUserRoleModel.belongsTo(UserModel, { foreignKey: "userId" });

module.exports = { UserModel };
