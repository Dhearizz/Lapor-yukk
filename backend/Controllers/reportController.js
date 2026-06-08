const {
  Report,
  Category,
  User,
  Comment,
} = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { status } = req.query;

    const where = {};
    if (status && status !== "all") {
      where.status = status;
    }

    const reports = await Report.findAll({
      where,
      include: [
        { model: Category },
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(reports);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const report = await Report.findByPk(
      req.params.id,
      {
        include: [
          { model: Category },
          {
            model: User,
            attributes: [
              "id",
              "name",
              "email",
            ],
          },
        ],
      }
    );

    if (!report) {
      return res.status(404).json({
        message:
          "Report tidak ditemukan",
      });
    }

    res.json(report);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.create = async (req, res) => {
  console.log("BODY =", req.body);
  console.log("FILE =", req.file);
  console.log("USER =", req.user);

  try {
    const report = await Report.create({
      title: req.body.title,
      description: req.body.description,
      categoryId: req.body.categoryId,
      location: req.body.location,

      image: req.file
        ? req.file.filename
        : null,

      userId: req.user.id,
    });

    res.status(201).json(report);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getMyReports = async (
  req,
  res
) => {
  try {
    const reports = await Report.findAll({
      where: {
        userId: req.user.id,
      },

      include: [
        { model: Category },
      ],

      order: [["createdAt", "DESC"]],
    });

    res.json(reports);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getCommentsByReport = async (req, res) => {
  const comments = await Comment.findAll({
    where: {
      reportId: req.params.id,
    },
  });

  res.json(comments);
};

exports.update = async (req, res) => {
  try {
    const report = await Report.findByPk(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Report tidak ditemukan",
      });
    }

    await report.update({
      title: req.body.title ?? report.title,
      description: req.body.description ?? report.description,
      categoryId: req.body.categoryId ?? report.categoryId,
      location: req.body.location ?? report.location,

      // TAMBAHAN INI
      status: req.body.status ?? report.status,
    });

    res.json({
      message: "Report berhasil diupdate",
      report,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message,
    });
  }
};;

exports.delete = async (req, res) => {
  try {
    const report =
      await Report.findByPk(
        req.params.id
      );

    if (!report) {
      return res.status(404).json({
        message:
          "Report tidak ditemukan",
      });
    }

    await report.destroy();

    res.json({
      message:
        "Report berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};