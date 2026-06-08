const { Comment, User } = require("../models");

exports.create = async (req, res) => {
  try {
    const data = await Comment.create({
      comment: req.body.comment,
      reportId: req.body.reportId,
      userId: req.user.id,
      parentId: req.body.parentId || null,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getByReport = async (req, res) => {
  try {
    const { reportId } = req.query;

    const comments = await Comment.findAll({
      where: { reportId },
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
      ],
      order: [["createdAt", "ASC"]],
    });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};