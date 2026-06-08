const { Category } = require("../models");

exports.create = async (req, res) => {
  try {
    const data = await Category.create(req.body);

    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const data = await Category.findAll();

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};