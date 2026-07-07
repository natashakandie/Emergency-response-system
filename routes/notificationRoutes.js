const express = require("express");
const notificationController = require("../controllers/notificationController");
const router = express.Router();

router.get("/", notificationController.getNotifications);
router.post("/:id/read", notificationController.markRead);

module.exports = router;
