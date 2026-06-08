const { DataTypes } = require("sequelize");
const db = require("../config/database");

const ReportImage = db.define("ReportImage", {
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});



module.exports = ReportImage;