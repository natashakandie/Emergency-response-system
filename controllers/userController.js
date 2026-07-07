const userModel = require("../models/userModel");

const listUsers = async (req, res) => {
  const users = await userModel.getAllUsers();
  res.render("admin/admin-dashboard", { users, stats: {} });
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;
  await userModel.deleteUser(userId);
  res.redirect("/admin/dashboard");
};

module.exports = {
  listUsers,
  deleteUser,
};
