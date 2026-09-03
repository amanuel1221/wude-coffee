import api from "./api";

/*
|--------------------------------------------------------------------------
| PUBLIC REVIEW API
|--------------------------------------------------------------------------
*/

// Get approved reviews for a menu item
export const getMenuItemReviews = async (menuItemId) => {
  return api(`/reviews/menu/${menuItemId}`);
};

// Get calculated rating for a menu item
export const getMenuItemRating = async (menuItemId) => {
  return api(`/reviews/menu/${menuItemId}/rating`);
};

// Submit a new review
// Backend automatically saves it as isApproved: false
export const createReview = async ({
  menuItem,
  name,
  rating,
  description,
}) => {
  return api("/reviews", {
    method: "POST",
    body: {
      menuItem,
      name,
      rating,
      description,
    },
  });
};

/*
|--------------------------------------------------------------------------
| ADMIN REVIEW API
|--------------------------------------------------------------------------
*/

// Get all reviews
export const getAllReviews = async () => {
  return api("/reviews/admin");
};

// Approve review
export const approveReview = async (reviewId) => {
  return api(`/reviews/${reviewId}/approve`, {
    method: "PATCH",
  });
};

// Unapprove review
export const unapproveReview = async (reviewId) => {
  return api(`/reviews/${reviewId}/unapprove`, {
    method: "PATCH",
  });
};

// Delete review
export const deleteReview = async (reviewId) => {
  return api(`/reviews/${reviewId}`, {
    method: "DELETE",
  });
};