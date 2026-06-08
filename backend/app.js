const express = require("express");
const cors = require("cors");
const db = require("./config/database");
const userRoutes = require("./routes/userRoutes");

require("./models");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* ================= ROUTES ================= */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
app.use("/api/users", userRoutes);

/* 🔥 ADD THIS (IMPORTANT) */
app.use("/api/admin", require("./routes/adminRoutes"));

/* ========================================= */
db.sync()
  .then(() => {
    console.log("DB SYNC OK");

    app.listen(3000, () => {
      console.log("🚀 Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log("DB ERROR:", err);
  });