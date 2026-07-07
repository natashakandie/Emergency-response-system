const express = require("express");
const { verifyToken } = require("../middleware/auth");
const userModel = require("../models/userModel");
const incidentModel = require("../models/incidentModel");
const router = express.Router();

router.get("/", (req, res) => res.render("index"));
router.get("/login", (req, res) => res.redirect("/auth/login"));
router.get("/register", (req, res) => res.redirect("/auth/register"));

router.get("/dashboard", verifyToken, async (req, res) => {
  const incidents = await incidentModel.getAllIncidents();
  if (req.user.role_id === 1) {
    return res.render("citizen/dashboard", { incidents, user: req.user });
  }
  if (req.user.role_id === 2) {
    return res.render("dispatcher/dispatcher-dashboard", {
      incidents,
      user: req.user,
    });
  }
  if (req.user.role_id === 3) {
    return res.render("responder/responder-dashboard", {
      incidents,
      user: req.user,
    });
  }
  const users = await userModel.getAllUsers();
  res.render("admin/admin-dashboard", {
    incidents,
    users,
    user: req.user,
    stats: {},
  });
});

router.get("/logout", verifyToken, (req, res) => res.redirect("/auth/logout"));

module.exports = router;
