const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getMessages,
  getMessage,
  markMessageAsRead,
  deleteMessage,
  getUnreadMessageCount,
  createMessage,
} = require("../controllers/messageController");


// ========================================
// PUBLIC
// ========================================

router.post(
  "/",
  createMessage
);


// ========================================
// ADMIN
// ========================================

// IMPORTANT:
// Specific route must come before /:id

router.get(
  "/unread-count",
  protect,
  getUnreadMessageCount
);

router.get(
  "/",
  protect,
  getMessages
);

router.get(
  "/:id",
  protect,
  getMessage
);

router.patch(
  "/:id/read",
  protect,
  markMessageAsRead
);

router.delete(
  "/:id",
  protect,
  deleteMessage
);


module.exports = router;