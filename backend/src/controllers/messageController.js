const Message = require("../models/Message");


// ========================================
// CREATE MESSAGE
// PUBLIC
// ========================================

exports.createMessage = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
    } = req.body;


    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, and message are required",
      });
    }


    // Basic email validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email",
      });
    }


    const newMessage = await Message.create({
      name,
      email,
      phone,
      subject,
      message,
    });


    return res.status(201).json({
      success: true,
      message:
        "Your message has been sent successfully",
      data: {
        id: newMessage._id,
      },
    });

  } catch (error) {
    console.error(
      "Create Message Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to send your message",
    });
  }
};


// ========================================
// GET ALL MESSAGES
// ADMIN ONLY
// ========================================

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 });


    const unreadCount =
      await Message.countDocuments({
        isRead: false,
      });


    return res.status(200).json({
      success: true,
      count: messages.length,
      unreadCount,
      messages,
    });

  } catch (error) {
    console.error(
      "Get Messages Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to get messages",
    });
  }
};


// ========================================
// GET SINGLE MESSAGE
// ADMIN ONLY
// ========================================

exports.getMessage = async (req, res) => {
  try {
    const message = await Message.findById(
      req.params.id
    );


    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }


    return res.status(200).json({
      success: true,
      message,
    });

  } catch (error) {
    console.error(
      "Get Message Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to get message",
    });
  }
};


// ========================================
// MARK MESSAGE AS READ
// ADMIN ONLY
// ========================================

exports.markMessageAsRead = async (
  req,
  res
) => {
  try {
    const message =
      await Message.findByIdAndUpdate(
        req.params.id,
        {
          isRead: true,
        },
        {
          new: true,
        }
      );


    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }


    return res.status(200).json({
      success: true,
      message:
        "Message marked as read",
      data: message,
    });

  } catch (error) {
    console.error(
      "Mark Message Read Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update message",
    });
  }
};


// ========================================
// MARK MESSAGE AS UNREAD
// ADMIN ONLY
// ========================================

exports.markMessageAsUnread = async (
  req,
  res
) => {
  try {
    const message =
      await Message.findByIdAndUpdate(
        req.params.id,
        {
          isRead: false,
        },
        {
          new: true,
        }
      );


    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }


    return res.status(200).json({
      success: true,
      message:
        "Message marked as unread",
      data: message,
    });

  } catch (error) {
    console.error(
      "Mark Message Unread Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update message",
    });
  }
};


// ========================================
// DELETE MESSAGE
// ADMIN ONLY
// ========================================

exports.deleteMessage = async (req, res) => {
  try {
    const message =
      await Message.findById(
        req.params.id
      );


    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }


    await message.deleteOne();


    return res.status(200).json({
      success: true,
      message:
        "Message deleted successfully",
    });

  } catch (error) {
    console.error(
      "Delete Message Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to delete message",
    });
  }
};

exports.getUnreadMessageCount = async (
  req,
  res
) => {
  try {
    const count = await Message.countDocuments({
      status: "unread",
    });

    return res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    console.error(
      "Unread Message Count Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to get unread message count",
    });
  }
};