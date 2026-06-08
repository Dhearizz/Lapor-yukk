const router = require("express").Router();
const userController = require("../controllers/userController");

router.get("/", userController.getAll);
router.delete("/:id", userController.deleteUser);

module.exports = router;