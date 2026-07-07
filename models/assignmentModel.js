const pool = require("../config/db");

const createAssignment = async (incident_id, responder_id) => {
  const [result] = await pool.query(
    "INSERT INTO assignments (incident_id, responder_id, assigned_at, status) VALUES (?, ?, NOW(), ?)",
    [incident_id, responder_id, "Assigned"],
  );
  return result.insertId;
};

module.exports = {
  createAssignment,
};
