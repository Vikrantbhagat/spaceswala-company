const express = require("express");
const router = express.Router();
const {
  createNotification,
  getNotifications,
  getNotificationById,
  markAsRead,
  deleteNotification,
} = require("../../controllers/developer/developerNotificationController");

// Notification CRUD routes
router.route("/").post(createNotification).get(getNotifications);
router.route("/:id").get(getNotificationById).put(markAsRead).delete(deleteNotification);

module.exports = router;
