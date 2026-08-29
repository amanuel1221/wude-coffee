const express = require("express");

const {
  createMessage,
  getMessages,
  getMessage,
  markMessageAsRead,
  markMessageAsUnread,
  deleteMessage,
} = require("../controllers/messageController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// PUBLIC
// ========================================

// Contact form
router.post("/", createMessage);


// ========================================
// ADMIN
// ========================================

// Get all messages
router.get("/", protect, getMessages);

// Get one message
router.get("/:id", protect, getMessage);

// Mark as read
router.patch(
  "/:id/read",
  protect,
  markMessageAsRead
);

// Mark as unread
router.patch(
  "/:id/unread",
  protect,
  markMessageAsUnread
);

// Delete
router.delete(
  "/:id",
  protect,
  deleteMessage
);


module.exports = router;