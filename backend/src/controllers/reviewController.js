const Review = require("../models/Review");
const Menu = require("../models/Menu");

/*
|--------------------------------------------------------------------------
| Create Review
|--------------------------------------------------------------------------
| Public
| Customer submits a review.
| Review always starts as unapproved.
|--------------------------------------------------------------------------
*/

const createReview = async (req, res) => {
  try {
    const {
      menuItem,
      name,
      rating,
      description,
    } = req.body;

    // ---------------------------------------------------------------
    // Validate required fields
    // ---------------------------------------------------------------

    if (!menuItem || !name || !rating || !description) {
      return res.status(400).json({
        message:
          "Menu item, name, rating, and description are required.",
      });
    }

    // ---------------------------------------------------------------
    // Validate menu item
    // ---------------------------------------------------------------

    const menu = await Menu.findById(menuItem);

    if (!menu) {
      return res.status(404).json({
        message: "Menu item not found.",
      });
    }

    // ---------------------------------------------------------------
    // Validate rating
    // ---------------------------------------------------------------

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        message: "Rating must be a whole number between 1 and 5.",
      });
    }

    // ---------------------------------------------------------------
    // Create review
    // ---------------------------------------------------------------

    const review = await Review.create({
      menuItem,
      name,
      rating: numericRating,
      description,

      // IMPORTANT:
      // Never trust the frontend with approval.
      isApproved: false,
    });

    return res.status(201).json({
      message:
        "Thank you! Your review has been submitted and is waiting for approval.",
      review: {
        id: review._id,
        name: review.name,
        rating: review.rating,
        description: review.description,
        isApproved: review.isApproved,
        createdAt: review.createdAt,
      },
    });
  } catch (error) {
    console.error("Create review error:", error);

    return res.status(500).json({
      message: "Failed to submit review.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get Approved Reviews For Menu Item
|--------------------------------------------------------------------------
| Public
|--------------------------------------------------------------------------
*/

const getMenuItemReviews = async (req, res) => {
  try {
    const { menuItemId } = req.params;

    // ---------------------------------------------------------------
    // Check menu item
    // ---------------------------------------------------------------

    const menu = await Menu.findById(menuItemId);

    if (!menu) {
      return res.status(404).json({
        message: "Menu item not found.",
      });
    }

    // ---------------------------------------------------------------
    // Get approved reviews only
    // ---------------------------------------------------------------

    const reviews = await Review.find({
      menuItem: menuItemId,
      isApproved: true,
    })
      .select("name rating description createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get menu item reviews error:", error);

    return res.status(500).json({
      message: "Failed to load reviews.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get Rating Summary
|--------------------------------------------------------------------------
| Public
|
| Only approved reviews are included.
|--------------------------------------------------------------------------
*/

const getMenuItemRating = async (req, res) => {
  try {
    const { menuItemId } = req.params;

    // ---------------------------------------------------------------
    // Check menu item
    // ---------------------------------------------------------------

    const menu = await Menu.findById(menuItemId);

    if (!menu) {
      return res.status(404).json({
        message: "Menu item not found.",
      });
    }

    // ---------------------------------------------------------------
    // Calculate rating from approved reviews
    // ---------------------------------------------------------------

    const result = await Review.aggregate([
      {
        $match: {
          menuItem: menu._id,
          isApproved: true,
        },
      },

      {
        $group: {
          _id: "$menuItem",

          averageRating: {
            $avg: "$rating",
          },

          reviewCount: {
            $sum: 1,
          },

          totalRating: {
            $sum: "$rating",
          },
        },
      },
    ]);

    // ---------------------------------------------------------------
    // No approved reviews
    // ---------------------------------------------------------------

    if (result.length === 0) {
      return res.status(200).json({
        averageRating: 0,
        reviewCount: 0,
      });
    }

    const ratingData = result[0];

    return res.status(200).json({
      averageRating: Number(
        ratingData.averageRating.toFixed(1)
      ),

      reviewCount: ratingData.reviewCount,
    });
  } catch (error) {
    console.error("Get menu item rating error:", error);

    return res.status(500).json({
      message: "Failed to calculate rating.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get All Reviews For Admin
|--------------------------------------------------------------------------
| Protected + Admin
|--------------------------------------------------------------------------
*/

const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("menuItem", "name category image")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get all reviews error:", error);

    return res.status(500).json({
      message: "Failed to load reviews.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Approve Review
|--------------------------------------------------------------------------
| Protected + Admin
|--------------------------------------------------------------------------
*/

const approveReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        message: "Review not found.",
      });
    }

    review.isApproved = true;

    await review.save();

    return res.status(200).json({
      message: "Review approved successfully.",
      review,
    });
  } catch (error) {
    console.error("Approve review error:", error);

    return res.status(500).json({
      message: "Failed to approve review.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Unapprove Review
|--------------------------------------------------------------------------
| Protected + Admin
|--------------------------------------------------------------------------
*/

const unapproveReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        message: "Review not found.",
      });
    }

    review.isApproved = false;

    await review.save();

    return res.status(200).json({
      message: "Review removed from public view.",
      review,
    });
  } catch (error) {
    console.error("Unapprove review error:", error);

    return res.status(500).json({
      message: "Failed to unapprove review.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Delete Review
|--------------------------------------------------------------------------
| Protected + Admin
|--------------------------------------------------------------------------
*/

const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        message: "Review not found.",
      });
    }

    await Review.findByIdAndDelete(reviewId);

    return res.status(200).json({
      message: "Review deleted successfully.",
    });
  } catch (error) {
    console.error("Delete review error:", error);

    return res.status(500).json({
      message: "Failed to delete review.",
    });
  }
};

module.exports = {
  createReview,
  getMenuItemReviews,
  getMenuItemRating,
  getAllReviews,
  approveReview,
  unapproveReview,
  deleteReview,
};