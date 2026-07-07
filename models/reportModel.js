const pool = require("../config/db");

const createReport = async ({ incident_id, responder_id, report_text }) => {
  const [result] = await pool.query(
    "INSERT INTO reports (incident_id, responder_id, report_text, created_at) VALUES (?, ?, ?, NOW())",
    [incident_id, responder_id, report_text],
  );
  return result.insertId;
};

module.exports = {
  createReport,
};
