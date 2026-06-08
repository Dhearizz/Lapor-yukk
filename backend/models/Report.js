const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Report = db.define("Report", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  status: {
  type: DataTypes.ENUM(
    "pending",
    "approved",
    "rejected",
    "processing",
    "done"
  ),
  defaultValue: "pending",
},

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },

  location: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

module.exports = Report;