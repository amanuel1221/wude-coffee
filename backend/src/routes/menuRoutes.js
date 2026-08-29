const express = require("express");

const {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menuController");

const protect = require("../middleware/authMiddleware");

const upload = require(
  "../middleware/uploadMiddleware"
);

const router = express.Router();


// ========================================
// PUBLIC
// ========================================

router.get("/", getMenuItems);

router.get("/:id", getMenuItem);


// ========================================
// ADMIN ONLY
// ========================================

router.post(
  "/",
  protect,
  upload.single("image"),
  createMenuItem
);


router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateMenuItem
);


router.delete(
  "/:id",
  protect,
  deleteMenuItem
);


module.exports = router;