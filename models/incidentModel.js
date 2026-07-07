const pool = require("../config/db");

const createIncident = async (incident) => {
  const {
    title,
    description,
    incident_type_id,
    user_id,
    latitude,
    longitude,
    severity,
    classification,
    resource_recommendation,
    image_path,
  } = incident;
  const [result] = await pool.query(
    `INSERT INTO incidents (title, description, incident_type_id, user_id, latitude, longitude, severity, classification, resource_recommendation, image_path, status, reported_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', NOW(), NOW())`,
    [
      title,
      description,
      incident_type_id,
      user_id,
      latitude,
      longitude,
      severity,
      classification,
      resource_recommendation,
      image_path,
    ],
  );
  return result.insertId;
};

const getIncidentById = async (id) => {
  const [rows] = await pool.query(
    `SELECT i.*, t.name AS incident_type, u.name AS reporter, u.email AS reporter_email
     FROM incidents i
     LEFT JOIN incident_types t ON i.incident_type_id = t.id
     LEFT JOIN users u ON i.user_id = u.id
     WHERE i.id = ?`,
    [id],
  );
  return rows[0];
};

const getAllIncidents = async () => {
  const [rows] = await pool.query(
    `SELECT i.id, i.title, i.status, i.severity, i.classification, i.latitude, i.longitude, i.reported_at, t.name AS incident_type, u.name AS reporter
     FROM incidents i
     LEFT JOIN incident_types t ON i.incident_type_id = t.id
     LEFT JOIN users u ON i.user_id = u.id
     ORDER BY i.reported_at DESC`,
  );
  return rows;
};

const updateIncidentStatus = async (id, status, priority, responder_id) => {
  const [result] = await pool.query(
    "UPDATE incidents SET status = ?, priority = ?, responder_id = ?, updated_at = NOW() WHERE id = ?",
    [status, priority, responder_id, id],
  );
  return result.affectedRows;
};

const saveIncidentUpdate = async (incident_id, responder_id, status, note) => {
  const [result] = await pool.query(
    "INSERT INTO incident_updates (incident_id, responder_id, status, note, updated_at) VALUES (?, ?, ?, ?, NOW())",
    [incident_id, responder_id, status, note],
  );
  return result.insertId;
};

module.exports = {
  createIncident,
  getIncidentById,
  getAllIncidents,
  updateIncidentStatus,
  saveIncidentUpdate,
};
