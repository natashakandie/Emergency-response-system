const pool = require("../config/db");

const getRoles = async () => {
  const [rows] = await pool.query("SELECT * FROM roles");
  return rows;
};

module.exports = {
  getRoles,
};
