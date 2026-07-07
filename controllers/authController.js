const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const { generateToken } = require("../middleware/auth");
const userModel = require("../models/userModel");
const roleModel = require("../models/roleModel");

const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(422)
      .render("auth/register", { errors: errors.array(), oldInputs: req.body });
  }

  const { name, email, password, role_id } = req.body;
  const existingUser = await userModel.findUserByEmail(email);
  if (existingUser) {
    return res
      .status(409)
      .render("auth/register", {
        errors: [{ msg: "Email already in use" }],
        oldInputs: req.body,
      });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const userId = await userModel.createUser({
    name,
    email,
    password: hashedPassword,
    role_id,
  });
  const token = generateToken({ id: userId, email, role_id });

  res.cookie("token", token, { httpOnly: true, sameSite: "lax" });
  res.redirect("/dashboard");
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findUserByEmail(email);
  if (!user) {
    return res
      .status(401)
      .render("auth/login", {
        error: "Invalid credentials",
        oldInputs: req.body,
      });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res
      .status(401)
      .render("auth/login", {
        error: "Invalid credentials",
        oldInputs: req.body,
      });
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
    role_id: user.role_id,
  });
  res.cookie("token", token, { httpOnly: true, sameSite: "lax" });
  res.redirect("/dashboard");
};

const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};

const showRegister = async (req, res) => {
  const roles = await roleModel.getRoles();
  res.render("auth/register", { roles, errors: [], oldInputs: {} });
};

const showLogin = (req, res) => {
  res.render("auth/login", { error: null, oldInputs: {} });
};

module.exports = {
  register,
  login,
  logout,
  showRegister,
  showLogin,
};
