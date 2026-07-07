const pool = require("../config/db");

const createUser = async (userData) => {
  const { name, email, password, role_id } = userData;
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role_id, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())",
    [name, email, password, role_id],
  );
  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  return rows[0];
};

const findUserById = async (id) => {
  const [rows] = await pool.query(
    "SELECT u.*, r.name AS role_name FROM users u JOIN roles r ON u.role_id = r.id WHERE u.id = ?",
    [id],
  );
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await pool.query(
    "SELECT u.id, u.name, u.email, r.name AS role, u.created_at FROM users u JOIN roles r ON u.role_id = r.id ORDER BY u.created_at DESC",
  );
  return rows;
};

const deleteUser = async (id) => {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows;
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getAllUsers,
  deleteUser,
};
