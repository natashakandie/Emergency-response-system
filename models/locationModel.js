const pool = require("../config/db");

const addLocation = async (location) => {
  const { incident_id, user_id, latitude, longitude } = location;
  const [result] = await pool.query(
    "INSERT INTO locations (incident_id, user_id, latitude, longitude, recorded_at) VALUES (?, ?, ?, ?, NOW())",
    [incident_id, user_id, latitude, longitude],
  );
  return result.insertId;
};

module.exports = {
  addLocation,
};
