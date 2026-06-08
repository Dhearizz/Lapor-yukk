const { Report, User } = require("../models");

exports.getStats = async (req, res) => {
  try {
    const totalReports = await Report.count();

    const pending = await Report.count({
      where: { status: "pending" },
    });

    const users = await User.count();

    return res.json({
      totalReports,
      pending,
      users,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};