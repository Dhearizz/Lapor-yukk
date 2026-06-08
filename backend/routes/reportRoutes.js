const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  getAll,
  getById,
  create,
  update,
  delete: deleteReport,
  getMyReports,
} = require("../controllers/reportController");

/* =========================
   IMPORTANT: SPECIFIC ROUTE FIRST
========================= */

// GET my reports (harus di atas /:id biar tidak ketangkep param id)
router.get("/me", auth, getMyReports);

/* =========================
   GENERAL ROUTES
========================= */

// GET all reports (support ?status=)
router.get("/", auth, getAll);

// GET report by id
router.get("/:id", auth, getById);

// CREATE report
router.post("/", auth, upload.single("image"), create);

// UPDATE report (status/title/dll)
router.put("/:id", auth, update);

// DELETE report
router.delete("/:id", auth, deleteReport);

module.exports = router;