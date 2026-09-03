const express = require("express");

const router = express.Router();

const {
  trackPageView,
  trackSessionEnd,
  getAnalytics,
} = require("../controllers/analyticsController");

const protect = require("../middleware/authMiddleware");

router.post(
  "/track",
  trackPageView
);

router.post(
  "/session",
  trackSessionEnd
);

router.get(
  "/",
  protect,
  getAnalytics
);


module.exports = router;