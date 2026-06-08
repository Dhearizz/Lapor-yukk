const { Sequelize } = require("sequelize");

const db = new Sequelize("lapor_aja", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = db;