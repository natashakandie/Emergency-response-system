const express = require("express");
const { authorize } = require("../middleware/role");
const userController = require("../controllers/userController");
const router = express.Router();

router.get("/", authorize(["Administrator"]), userController.listUsers);
router.delete("/:id", authorize(["Administrator"]), userController.deleteUser);

module.exports = router;
