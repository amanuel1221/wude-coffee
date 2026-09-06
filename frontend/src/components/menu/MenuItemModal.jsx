import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { HiXMark, HiStar, HiOutlineStar } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

import { getMenuItemReviews, getMenuItemRating } from "../../api/reviews";
import ReviewModal from "./ReviewModal";

const MenuItemModal = ({ item, onClose }) => {
  const { t } = useTranslation();

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  const [isReviewsLoading, setIsReviewsLoading] = useState(false);
  const [reviewsError, setReviewsError] = useState("");
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  useEffect(() => {
    if (!item) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  const loadReviews = async () => {
    const menuItemId = item?._id || item?.id;

    if (!menuItemId) return;

    try {
      setIsReviewsLoading(true);
      setReviewsError("");

      const [reviewsResponse, ratingResponse] = await Promise.all([
        getMenuItemReviews(menuItemId),
        getMenuItemRating(menuItemId),
      ]);

      setReviews(reviewsResponse?.reviews || []);
      setAverageRating(Number(ratingResponse?.averageRating || 0));
      setReviewCount(Number(ratingResponse?.reviewCount || 0));
    } catch (error) {
      console.error("Failed to load menu reviews:", error);
      setReviewsError(
        error.message || t("menuItemModal.loadError")
      );
    } finally {
      setIsReviewsLoading(false);
    }
  };

  useEffect(() => {
    if (!item?._id && !item?.id) return;
    loadReviews();
  }, [item]);

  const renderStars = (rating, size = "text-base") => {
    return (
      <div
        className={`flex items-center gap-0.5 ${size}`}
        aria-label={t("menuItemModal.ratingAriaLabel", { rating })}
      >
        {[1, 2, 3, 4, 5].map((star) =>
          star <= Math.round(rating) ? (
            <HiStar key={star} aria-hidden="true" className="text-amber-400" />
          ) : (
            <HiOutlineStar key={star} aria-hidden="true" className="text-stone-300" />
          )
        )}
      </div>
    );
  };

  const handleReviewSubmitted = async () => {
    await loadReviews();
  };

  return (
    <>
      <AnimatePresence>
        {item && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-item-title"
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                onClose();
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-[#F8F6F0] shadow-xl sm:max-w-2xl sm:rounded-3xl"
            >
              <button
                type="button"
                aria-label={t("menuItemModal.closeDetails")}
                onClick={onClose}
                className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-md transition-all hover:bg-stone-100 focus:outline-none"
              >
                <HiXMark aria-hidden="true" className="text-xl" />
              </button>

              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                <div className="p-4 sm:p-6">
                  <div className="relative h-52 overflow-hidden rounded-2xl bg-stone-100 sm:h-64">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    {item.isAvailable !== false && (
                      <div className="absolute right-3 top-3">
                        <span className="rounded-full bg-[#006B3F] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                          {t("menuItemModal.available")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-4 pb-6 sm:px-6">
                  <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C5E3C]">
                          {t("menuItemModal.wudeCoffee")}
                        </span>

                        <h2
                          id="modal-item-title"
                          className="mt-1 font-display text-2xl font-bold text-[#006B3F]"
                        >
                          {item.name}
                        </h2>
                      </div>

                      <span className="font-display text-xl font-extrabold text-[#006B3F]">
                        {item.price} ETB
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      {renderStars(averageRating, "text-sm")}

                      <span className="text-xs font-bold text-stone-800">
                        {averageRating > 0
                          ? averageRating.toFixed(1)
                          : t("menuItemModal.noRating")}
                      </span>

                      <span className="text-xs text-stone-400">
                        {reviewCount === 1
                          ? t("menuItemModal.reviewCount", { count: reviewCount })
                          : t("menuItemModal.reviewCount_plural", {
                              count: reviewCount,
                            })}
                      </span>
                    </div>

                    <div className="my-4 h-px w-full bg-stone-100" />

                    <p className="text-xs leading-relaxed text-[#665A52] sm:text-sm">
                      {item.description}
                    </p>

                    {item.ingredients && item.ingredients.length > 0 && (
                      <div className="mt-5">
                        <h3 className="font-display text-sm font-bold text-[#2D211A]">
                          {t("menuItemModal.ingredients")}
                        </h3>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.ingredients.map((ingredient) => (
                            <span
                              key={ingredient}
                              className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium text-stone-600"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C5E3C]">
                          {t("menuItemModal.reviewsLabel")}
                        </span>

                        <h3 className="font-display text-lg font-bold text-[#2D211A]">
                          {t("menuItemModal.customerFeedback")}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsReviewModalOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#006B3F] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#005230]"
                      >
                        <HiStar className="text-amber-300" />
                        {t("menuItemModal.giveRating")}
                      </button>
                    </div>

                    <div className="mt-4">
                      {isReviewsLoading ? (
                        <div className="flex items-center justify-center py-6">
                          <div className="h-6 w-6 animate-spin rounded-full border-2 border-stone-200 border-t-[#006B3F]" />
                        </div>
                      ) : reviewsError ? (
                        <p className="text-xs text-red-600">{reviewsError}</p>
                      ) : reviews.length === 0 ? (
                        <p className="py-4 text-center text-xs text-stone-500">
                          {t("menuItemModal.noReviews")}
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {reviews.map((review) => (
                            <div
                              key={review._id}
                              className="rounded-xl border border-stone-100 bg-[#F8F6F0]/60 p-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-stone-800">
                                  {review.name}
                                </span>

                                {renderStars(review.rating, "text-xs")}
                              </div>

                              <p className="mt-1.5 text-xs text-[#665A52]">
                                {review.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ReviewModal
        item={item}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmitted={handleReviewSubmitted}
      />
    </>
  );
};

MenuItemModal.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.string),
    isAvailable: PropTypes.bool,
  }),
  onClose: PropTypes.func.isRequired,
};

export default MenuItemModal;