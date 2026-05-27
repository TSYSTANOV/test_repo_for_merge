const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("meal", "root", "12345678", {
  dialect: "mysql",
  host: "127.0.0.1",
  logging: false,
});

const startDB = async () => {
  try {
    await sequelize.authenticate();
    // await sequelize.sync({ force: true });
  } catch (err) {
    console.log(err);
  }
};

module.exports = { sequelize, startDB };
