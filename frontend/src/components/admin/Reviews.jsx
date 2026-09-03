import { useCallback, useEffect, useMemo, useState } from "react";
import {
  HiCheck,
  HiCheckCircle,
  HiClock,
  HiExclamationTriangle,
  HiOutlineStar,
  HiStar,
  HiTrash,
  HiXMark,
} from "react-icons/hi2";

import {
  approveReview,
  deleteReview,
  getAllReviews,
  unapproveReview,
} from "../../api/reviews";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  const [activeTab, setActiveTab] = useState("pending");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [processingId, setProcessingId] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);

  // ========================================
  // LOAD REVIEWS
  // ========================================

  const loadReviews = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getAllReviews();

      const data = Array.isArray(response)
        ? response
        : response?.reviews || response?.data || [];

      setReviews(data);
    } catch (error) {
      console.error("Failed to load reviews:", error);

      setError(
        error?.message ||
          "Failed to load reviews. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  // ========================================
  // FILTER REVIEWS
  // ========================================

  const pendingReviews = useMemo(
    () =>
      reviews.filter(
        (review) => !review.isApproved
      ),
    [reviews]
  );

  const approvedReviews = useMemo(
    () =>
      reviews.filter(
        (review) => review.isApproved
      ),
    [reviews]
  );

  const visibleReviews =
    activeTab === "pending"
      ? pendingReviews
      : approvedReviews;

  // ========================================
  // APPROVE
  // ========================================

  const handleApprove = async (reviewId) => {
    try {
      setProcessingId(reviewId);
      setError("");

      await approveReview(reviewId);

      setReviews((currentReviews) =>
        currentReviews.map((review) =>
          getReviewId(review) === reviewId
            ? {
                ...review,
                isApproved: true,
              }
            : review
        )
      );
    } catch (error) {
      console.error(
        "Failed to approve review:",
        error
      );

      setError(
        error?.message ||
          "Failed to approve review."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ========================================
  // UNAPPROVE
  // ========================================

  const handleUnapprove = async (reviewId) => {
    try {
      setProcessingId(reviewId);
      setError("");

      await unapproveReview(reviewId);

      setReviews((currentReviews) =>
        currentReviews.map((review) =>
          getReviewId(review) === reviewId
            ? {
                ...review,
                isApproved: false,
              }
            : review
        )
      );
    } catch (error) {
      console.error(
        "Failed to unapprove review:",
        error
      );

      setError(
        error?.message ||
          "Failed to unapprove review."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ========================================
  // DELETE
  // ========================================

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    const reviewId = getReviewId(deleteTarget);

    if (!reviewId) {
      return;
    }

    try {
      setProcessingId(reviewId);
      setError("");

      await deleteReview(reviewId);

      setReviews((currentReviews) =>
        currentReviews.filter(
          (review) =>
            getReviewId(review) !== reviewId
        )
      );

      setDeleteTarget(null);
    } catch (error) {
      console.error(
        "Failed to delete review:",
        error
      );

      setError(
        error?.message ||
          "Failed to delete review."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ========================================
  // REFRESH
  // ========================================

  const handleRefresh = () => {
    loadReviews();
  };

  return (
    <div className="min-h-full bg-coffee-bg">
      {/* =========================================
          PAGE HEADER
      ========================================== */}

      <div
        className="
          border-b
          border-coffee-dark/10
          bg-white
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-6

            sm:px-6
            sm:py-8

            lg:px-8
          "
        >
          <div
            className="
              flex
              flex-col
              gap-5

              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div>
              <div className="flex items-center gap-2">
                <HiStar
                  aria-hidden="true"
                  className="
                    text-xl
                    text-warm-gold
                  "
                />

                <p
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-copper
                  "
                >
                  Customer Feedback
                </p>
              </div>

              <h1
                className="
                  mt-2
                  font-display
                  text-2xl
                  font-semibold
                  tracking-tight
                  text-coffee-dark

                  sm:text-3xl
                "
              >
                Reviews
              </h1>

              <p
                className="
                  mt-2
                  max-w-xl
                  text-sm
                  leading-6
                  text-coffee-muted
                "
              >
                Review customer feedback before
                it appears publicly on Wude Coffee.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              className="
                inline-flex
                items-center
                justify-center
                rounded-lg
                border
                border-coffee-dark/10
                bg-white
                px-4
                py-2.5
                text-xs
                font-semibold
                text-coffee-dark
                shadow-sm
                transition-all
                duration-200

                hover:bg-coffee-surface
                disabled:cursor-not-allowed
                disabled:opacity-50

                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-copper
              "
            >
              <span
                className={
                  isLoading
                    ? "mr-2 animate-spin"
                    : "mr-2"
                }
              >
                ↻
              </span>

              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <main
        className="
          mx-auto
          max-w-7xl
          px-4
          py-6

          sm:px-6
          sm:py-8

          lg:px-8
        "
      >
        {/* =========================================
            ERROR
        ========================================== */}

        {error && (
          <div
            role="alert"
            className="
              mb-6
              flex
              items-start
              gap-3
              rounded-xl
              border
              border-red-200
              bg-red-50
              p-4
              text-sm
              text-red-700
            "
          >
            <HiExclamationTriangle
              aria-hidden="true"
              className="
                mt-0.5
                shrink-0
                text-lg
              "
            />

            <div className="flex-1">
              <p className="font-semibold">
                Something went wrong
              </p>

              <p className="mt-1 text-xs leading-5">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="
                shrink-0
                text-red-500
                transition-colors
                hover:text-red-700
              "
            >
              <HiXMark
                aria-hidden="true"
                className="text-lg"
              />
            </button>
          </div>
        )}

        {/* =========================================
            STATS
        ========================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-3

            sm:grid-cols-3
            sm:gap-4
          "
        >
          <StatCard
            label="Total Reviews"
            value={reviews.length}
            icon={HiStar}
          />

          <StatCard
            label="Pending"
            value={pendingReviews.length}
            icon={HiClock}
            accent="copper"
          />

          <StatCard
            label="Approved"
            value={approvedReviews.length}
            icon={HiCheckCircle}
            accent="green"
          />
        </div>

        {/* =========================================
            TABS
        ========================================== */}

        <div
          className="
            mt-8
            border-b
            border-coffee-dark/10
          "
        >
          <div
            className="
              flex
              gap-6
              overflow-x-auto
            "
          >
            <ReviewTab
              active={activeTab === "pending"}
              onClick={() =>
                setActiveTab("pending")
              }
              icon={HiClock}
              label="Pending"
              count={pendingReviews.length}
            />

            <ReviewTab
              active={activeTab === "approved"}
              onClick={() =>
                setActiveTab("approved")
              }
              icon={HiCheckCircle}
              label="Approved"
              count={approvedReviews.length}
            />
          </div>
        </div>

        {/* =========================================
            REVIEWS
        ========================================== */}

        <div className="mt-6">
          {isLoading ? (
            <ReviewsSkeleton />
          ) : visibleReviews.length === 0 ? (
            <EmptyReviews
              type={activeTab}
            />
          ) : (
            <div className="space-y-4">
              {visibleReviews.map((review) => (
                <ReviewCard
                  key={getReviewId(review)}
                  review={review}
                  isProcessing={
                    processingId ===
                    getReviewId(review)
                  }
                  onApprove={handleApprove}
                  onUnapprove={handleUnapprove}
                  onDelete={() =>
                    setDeleteTarget(review)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* =========================================
          DELETE CONFIRMATION
      ========================================== */}

      {deleteTarget && (
        <DeleteModal
          review={deleteTarget}
          isDeleting={
            processingId ===
            getReviewId(deleteTarget)
          }
          onCancel={() =>
            !processingId &&
            setDeleteTarget(null)
          }
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

// ========================================
// HELPERS
// ========================================

const getReviewId = (review) =>
  review?._id || review?.id;

const getMenuName = (review) => {
  if (
    typeof review?.menuItem === "object" &&
    review?.menuItem !== null
  ) {
    return (
      review.menuItem.name ||
      review.menuItem.title ||
      "Menu Item"
    );
  }

  return "Menu Item";
};

const formatReviewDate = (date) => {
  if (!date) {
    return "Unknown date";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsedDate);
};

// ========================================
// STAT CARD
// ========================================

const StatCard = ({
  label,
  value,
  icon: Icon,
  accent = "gold",
}) => {
  const accentClasses = {
    gold: {
      container: "bg-warm-gold/10",
      icon: "text-warm-gold",
    },
    copper: {
      container: "bg-copper/10",
      icon: "text-copper",
    },
    green: {
      container: "bg-ethiopian-green/10",
      icon: "text-ethiopian-green",
    },
  };

  const styles =
    accentClasses[accent] ||
    accentClasses.gold;

  return (
    <div
      className="
        rounded-xl
        border
        border-coffee-dark/10
        bg-white
        p-4
        shadow-sm

        sm:p-5
      "
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-coffee-muted
            "
          >
            {label}
          </p>

          <p
            className="
              mt-2
              font-display
              text-2xl
              font-semibold
              text-coffee-dark
            "
          >
            {value}
          </p>
        </div>

        <div
          className={`
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-lg
            ${styles.container}
          `}
        >
          <Icon
            aria-hidden="true"
            className={`
              text-xl
              ${styles.icon}
            `}
          />
        </div>
      </div>
    </div>
  );
};

// ========================================
// REVIEW TAB
// ========================================

const ReviewTab = ({
  active,
  onClick,
  icon: Icon,
  label,
  count,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative
        flex
        shrink-0
        items-center
        gap-2
        pb-3
        text-xs
        font-semibold
        transition-colors
        duration-200

        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-copper

        ${
          active
            ? "text-ethiopian-green"
            : "text-coffee-muted hover:text-coffee-dark"
        }
      `}
    >
      <Icon
        aria-hidden="true"
        className="text-base"
      />

      <span>{label}</span>

      <span
        className={`
          rounded-full
          px-2
          py-0.5
          text-[9px]
          font-bold

          ${
            active
              ? "bg-ethiopian-green/10 text-ethiopian-green"
              : "bg-coffee-surface text-coffee-muted"
          }
        `}
      >
        {count}
      </span>

      {active && (
        <span
          aria-hidden="true"
          className="
            absolute
            bottom-0
            left-0
            right-0
            h-0.5
            rounded-full
            bg-ethiopian-green
          "
        />
      )}
    </button>
  );
};

// ========================================
// REVIEW CARD
// ========================================

const ReviewCard = ({
  review,
  isProcessing,
  onApprove,
  onUnapprove,
  onDelete,
}) => {
  const reviewId = getReviewId(review);

  const rating = Math.min(
    5,
    Math.max(0, Number(review?.rating) || 0)
  );

  return (
    <article
      className="
        rounded-2xl
        border
        border-coffee-dark/10
        bg-white
        p-4
        shadow-sm
        transition-shadow
        duration-200

        sm:p-5

        hover:shadow-md
      "
    >
      {/* =========================================
          TOP
      ========================================== */}

      <div
        className="
          flex
          flex-col
          gap-4

          sm:flex-row
          sm:items-start
          sm:justify-between
        "
      >
        <div className="flex min-w-0 items-start gap-3">
          {/* Avatar */}

          <div
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-ethiopian-green/10
              font-display
              text-sm
              font-semibold
              text-ethiopian-green
            "
          >
            {String(
              review?.name || "C"
            )
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="min-w-0">
            <div
              className="
                flex
                flex-wrap
                items-center
                gap-x-2
                gap-y-1
              "
            >
              <h2
                className="
                  text-sm
                  font-semibold
                  text-coffee-dark
                "
              >
                {review?.name || "Anonymous"}
              </h2>

              {review?.isApproved ? (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1
                    rounded-full
                    bg-ethiopian-green/10
                    px-2
                    py-0.5
                    text-[9px]
                    font-bold
                    text-ethiopian-green
                  "
                >
                  <HiCheck
                    aria-hidden="true"
                    className="text-[10px]"
                  />
                  Approved
                </span>
              ) : (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1
                    rounded-full
                    bg-copper/10
                    px-2
                    py-0.5
                    text-[9px]
                    font-bold
                    text-copper
                  "
                >
                  <HiClock
                    aria-hidden="true"
                    className="text-[10px]"
                  />
                  Pending
                </span>
              )}
            </div>

            <div
              className="
                mt-1
                flex
                flex-wrap
                items-center
                gap-2
                text-[10px]
                text-coffee-muted
              "
            >
              <span>
                {getMenuName(review)}
              </span>

              <span aria-hidden="true">
                ·
              </span>

              <span>
                {formatReviewDate(
                  review?.createdAt
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Rating */}

        <div
          className="
            flex
            shrink-0
            items-center
            gap-0.5
          "
          aria-label={`${rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map(
            (star) =>
              star <= rating ? (
                <HiStar
                  key={star}
                  aria-hidden="true"
                  className="
                    text-base
                    text-warm-gold
                  "
                />
              ) : (
                <HiOutlineStar
                  key={star}
                  aria-hidden="true"
                  className="
                    text-base
                    text-coffee-dark/20
                  "
                />
              )
          )}
        </div>
      </div>

      {/* =========================================
          REVIEW TEXT
      ========================================== */}

      <div
        className="
          mt-5
          rounded-xl
          bg-coffee-bg
          p-4
        "
      >
        <p
          className="
            text-sm
            leading-6
            text-coffee-text
          "
        >
          “{review?.description || "No review text."}”
        </p>
      </div>

      {/* =========================================
          ACTIONS
      ========================================== */}

      <div
        className="
          mt-4
          flex
          flex-col
          gap-2

          sm:flex-row
          sm:items-center
          sm:justify-end
        "
      >
        {review?.isApproved ? (
          <button
            type="button"
            onClick={() =>
              onUnapprove(reviewId)
            }
            disabled={isProcessing}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-lg
              border
              border-coffee-dark/10
              bg-white
              px-4
              py-2.5
              text-xs
              font-semibold
              text-coffee-muted
              transition-all
              duration-200

              hover:border-copper/30
              hover:bg-copper/5
              hover:text-copper

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper
            "
          >
            {isProcessing ? (
              <LoadingSpinner />
            ) : (
              <HiXMark
                aria-hidden="true"
                className="text-base"
              />
            )}

            Unapprove
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onApprove(reviewId)
            }
            disabled={isProcessing}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-lg
              bg-ethiopian-green
              px-4
              py-2.5
              text-xs
              font-semibold
              text-white
              transition-all
              duration-200

              hover:bg-ethiopian-green/90

              disabled:cursor-not-allowed
              disabled:opacity-50

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-ethiopian-green
              focus-visible:ring-offset-2
            "
          >
            {isProcessing ? (
              <LoadingSpinner />
            ) : (
              <HiCheck
                aria-hidden="true"
                className="text-base"
              />
            )}

            Approve
          </button>
        )}

        <button
          type="button"
          onClick={onDelete}
          disabled={isProcessing}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-lg
            border
            border-red-200
            bg-red-50
            px-4
            py-2.5
            text-xs
            font-semibold
            text-red-600
            transition-all
            duration-200

            hover:bg-red-100

            disabled:cursor-not-allowed
            disabled:opacity-50

            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-red-400
          "
        >
          <HiTrash
            aria-hidden="true"
            className="text-base"
          />

          Delete
        </button>
      </div>
    </article>
  );
};

// ========================================
// EMPTY STATE
// ========================================

const EmptyReviews = ({ type }) => {
  const isPending = type === "pending";

  return (
    <div
      className="
        rounded-2xl
        border
        border-dashed
        border-coffee-dark/15
        bg-white
        px-5
        py-14
        text-center
      "
    >
      <div
        className="
          mx-auto
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-coffee-surface
        "
      >
        {isPending ? (
          <HiClock
            aria-hidden="true"
            className="
              text-2xl
              text-copper
            "
          />
        ) : (
          <HiCheckCircle
            aria-hidden="true"
            className="
              text-2xl
              text-ethiopian-green
            "
          />
        )}
      </div>

      <h2
        className="
          mt-4
          font-display
          text-lg
          font-semibold
          text-coffee-dark
        "
      >
        {isPending
          ? "No pending reviews"
          : "No approved reviews"}
      </h2>

      <p
        className="
          mx-auto
          mt-2
          max-w-sm
          text-sm
          leading-6
          text-coffee-muted
        "
      >
        {isPending
          ? "New customer reviews waiting for approval will appear here."
          : "Reviews you approve will appear here."}
      </p>
    </div>
  );
};

// ========================================
// LOADING SKELETON
// ========================================

const ReviewsSkeleton = () => {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="
            animate-pulse
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                h-10
                w-10
                rounded-full
                bg-coffee-surface
              "
            />

            <div className="flex-1">
              <div
                className="
                  h-3
                  w-32
                  rounded
                  bg-coffee-surface
                "
              />

              <div
                className="
                  mt-2
                  h-2
                  w-48
                  rounded
                  bg-coffee-surface
                "
              />
            </div>
          </div>

          <div
            className="
              mt-5
              h-20
              rounded-xl
              bg-coffee-bg
            "
          />
        </div>
      ))}
    </div>
  );
};

// ========================================
// DELETE MODAL
// ========================================

const DeleteModal = ({
  review,
  isDeleting,
  onCancel,
  onConfirm,
}) => {
  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/50
        p-4
        backdrop-blur-sm
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-review-title"
    >
      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          bg-white
          p-6
          shadow-2xl
        "
      >
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-red-50
          "
        >
          <HiTrash
            aria-hidden="true"
            className="
              text-xl
              text-red-600
            "
          />
        </div>

        <h2
          id="delete-review-title"
          className="
            mt-5
            font-display
            text-xl
            font-semibold
            text-coffee-dark
          "
        >
          Delete this review?
        </h2>

        <p
          className="
            mt-2
            text-sm
            leading-6
            text-coffee-muted
          "
        >
          This will permanently remove the
          review from your database. This action
          cannot be undone.
        </p>

        <div
          className="
            mt-5
            rounded-xl
            bg-coffee-bg
            p-4
          "
        >
          <p
            className="
              text-xs
              font-semibold
              text-coffee-dark
            "
          >
            {review?.name || "Anonymous"}
          </p>

          <p
            className="
              mt-1
              line-clamp-2
              text-xs
              leading-5
              text-coffee-muted
            "
          >
            {review?.description}
          </p>
        </div>

        <div
          className="
            mt-6
            flex
            flex-col-reverse
            gap-2

            sm:flex-row
            sm:justify-end
          "
        >
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="
              rounded-lg
              border
              border-coffee-dark/10
              px-4
              py-2.5
              text-xs
              font-semibold
              text-coffee-muted
              transition-colors

              hover:bg-coffee-surface

              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-lg
              bg-red-600
              px-4
              py-2.5
              text-xs
              font-semibold
              text-white
              transition-colors

              hover:bg-red-700

              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {isDeleting && <LoadingSpinner />}

            {isDeleting
              ? "Deleting..."
              : "Delete Review"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ========================================
// LOADING SPINNER
// ========================================

const LoadingSpinner = () => {
  return (
    <span
      aria-hidden="true"
      className="
        h-4
        w-4
        animate-spin
        rounded-full
        border-2
        border-current
        border-t-transparent
      "
    />
  );
};

export default Reviews;