const DeveloperNotification = require("../../models/developerNotification");

// @desc Create a new notification
exports.createNotification = async (req, res) => {
  try {
    const notification = await DeveloperNotification.create(req.body);
    res.status(201).json({ success: true, data: notification });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await DeveloperNotification.find()
      .populate("developerId", "name email") // populate only name & email
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// @desc Get notification by ID
exports.getNotificationById = async (req, res) => {
  try {
    const notification = await DeveloperNotification.findById(req.params.id).populate("developerId");
    if (!notification)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.status(200).json({ success: true, data: notification });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    const notification = await DeveloperNotification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!notification)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.status(200).json({ success: true, data: notification });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc Delete a notification
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await DeveloperNotification.findByIdAndDelete(req.params.id);
    if (!notification)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.status(200).json({ success: true, message: "Notification deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
