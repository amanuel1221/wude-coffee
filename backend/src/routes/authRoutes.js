const express = require("express");

const {
  login,
  me,
  logout,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// PUBLIC
// ========================================

// Admin login
router.post("/login", login);


// ========================================
// PROTECTED
// ========================================

// Get currently authenticated admin
router.get("/me", protect, me);

// Logout
router.post("/logout", protect, logout);


module.exports = router;