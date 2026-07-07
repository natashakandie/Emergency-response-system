const pool = require("../config/db");

const getAllTypes = async () => {
  const [rows] = await pool.query("SELECT * FROM incident_types ORDER BY name");
  return rows;
};

module.exports = {
  getAllTypes,
};
