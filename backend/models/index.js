const User = require("./User");
const Report = require("./Report");
const Category = require("./Category");
const Comment = require("./Comment");
const ReportImage = require("./ReportImage");

// USER - REPORT
User.hasMany(Report, { foreignKey: "userId" });
Report.belongsTo(User, { foreignKey: "userId" });

// CATEGORY - REPORT
Category.hasMany(Report, { foreignKey: "categoryId" });
Report.belongsTo(Category, { foreignKey: "categoryId" });

// USER - COMMENT
User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

// REPORT - COMMENT (ONLY ONCE ⚠️)
Report.hasMany(Comment, { foreignKey: "reportId" });
Comment.belongsTo(Report, { foreignKey: "reportId" });

// COMMENT REPLY (NESTED)
Comment.hasMany(Comment, {
  foreignKey: "parentId",
  as: "replies",
});

Comment.belongsTo(Comment, {
  foreignKey: "parentId",
  as: "parent",
});

// REPORT - IMAGE
Report.hasMany(ReportImage, { foreignKey: "reportId" });
ReportImage.belongsTo(Report, { foreignKey: "reportId" });

module.exports = {
  User,
  Report,
  Category,
  Comment,
  ReportImage,
};