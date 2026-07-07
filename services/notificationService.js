const notificationModel = require("../models/notificationModel");

const notifyIncidentCreated = async (user_id, incident_id) => {
  const message =
    "Your incident has been reported and is awaiting dispatcher review.";
  await notificationModel.createNotification({
    user_id,
    incident_id,
    message,
    type: "incident_created",
  });
};

const notifyIncidentUpdated = async (user_id, incident_id) => {
  const message =
    "An incident assigned to you has been updated by the dispatcher.";
  await notificationModel.createNotification({
    user_id,
    incident_id,
    message,
    type: "incident_update",
  });
};

const fetchNotifications = async (user_id) => {
  return notificationModel.getNotificationsByUser(user_id);
};

const markAsRead = async (id) => {
  return notificationModel.markNotificationRead(id);
};

module.exports = {
  notifyIncidentCreated,
  notifyIncidentUpdated,
  fetchNotifications,
  markAsRead,
};
