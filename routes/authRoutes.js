const express = require("express");
const { body } = require("express-validator");
const authController = require("../controllers/authController");
const router = express.Router();

router.get("/register", authController.showRegister);
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be 8+ characters"),
  ],
  authController.register,
);

router.get("/login", authController.showLogin);
router.post("/login", authController.login);
router.get("/logout", authController.logout);

module.exports = router;
