const notificationService = require("../services/notificationService");

const getNotifications = async (req, res) => {
  const notifications = await notificationService.fetchNotifications(
    req.user.id,
  );
  res.json({ notifications });
};

const markRead = async (req, res) => {
  await notificationService.markAsRead(req.params.id);
  res.json({ success: true });
};

module.exports = {
  getNotifications,
  markRead,
};
