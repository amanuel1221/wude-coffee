const express = require("express");

const router = express.Router();

const {
  trackPageView,
  trackSessionEnd,
  getAnalytics,
} = require("../controllers/analyticsController");

const protect = require("../middleware/authMiddleware");


// ========================================
// PUBLIC
// ========================================

router.post(
  "/track",
  trackPageView
);

router.post(
  "/session",
  trackSessionEnd
);


// ========================================
// ADMIN ONLY
// ========================================

router.get(
  "/",
  protect,
  getAnalytics
);


module.exports = router;