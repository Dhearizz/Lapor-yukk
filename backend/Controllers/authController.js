const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("REQ BODY:", req.body);

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
    });

    return res.status(201).json(user);
  } catch (err) {
    console.log("🔥 REGISTER ERROR DETAIL:");
    console.log(err); // PENTING

    return res.status(500).json({
      message: err.message,
      error: err.original || err,
    });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user)
    return res.status(404).json({ message: "User tidak ditemukan" });

  const valid = await bcrypt.compare(password, user.password);

  if (!valid)
    return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "SECRET_KEY"
  );

  res.json({ token, user });
};