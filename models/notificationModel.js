const pool = require("../config/db");

const createNotification = async (notification) => {
  const { user_id, incident_id, message, type } = notification;
  const [result] = await pool.query(
    "INSERT INTO notifications (user_id, incident_id, message, type, is_read, created_at) VALUES (?, ?, ?, ?, 0, NOW())",
    [user_id, incident_id, message, type],
  );
  return result.insertId;
};

const getNotificationsByUser = async (user_id) => {
  const [rows] = await pool.query(
    "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC",
    [user_id],
  );
  return rows;
};

const markNotificationRead = async (id) => {
  const [result] = await pool.query(
    "UPDATE notifications SET is_read = 1 WHERE id = ?",
    [id],
  );
  return result.affectedRows;
};

module.exports = {
  createNotification,
  getNotificationsByUser,
  markNotificationRead,
};
