const router = require("express").Router();
const ctrl = require("../controllers/commentController");
const auth = require("../middleware/auth");

// create comment
router.post("/", auth, ctrl.create);

// get comments by reportId (FIXED)
router.get("/", auth, ctrl.getByReport);

module.exports = router;