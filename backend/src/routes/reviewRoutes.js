const express = require("express");

const router = express.Router();

const {
  createReview,
  getMenuItemReviews,
  getMenuItemRating,
  getAllReviews,
  approveReview,
  unapproveReview,
  deleteReview,
} = require("../controllers/reviewController");

const 
  protect
  = require("../middleware/authMiddleware");

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/

// Submit review
router.post("/", createReview);

// Get approved reviews for a menu item
router.get(
  "/menu/:menuItemId",
  getMenuItemReviews
);

// Get calculated rating for a menu item
router.get(
  "/menu/:menuItemId/rating",
  getMenuItemRating
);

/*
|--------------------------------------------------------------------------
| ADMIN ROUTES
|--------------------------------------------------------------------------
*/

// Get all reviews
router.get(
  "/admin",
  protect,
  getAllReviews
);

// Approve review
router.patch(
  "/:reviewId/approve",
  protect,
  approveReview
);

// Unapprove review
router.patch(
  "/:reviewId/unapprove",
  protect,
  unapproveReview
);

// Delete review
router.delete(
  "/:reviewId",
  protect,
  deleteReview
);

module.exports = router;