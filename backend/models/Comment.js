const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Comment = db.define("Comment", {
  comment: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  parentId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
});

module.exports = Comment;