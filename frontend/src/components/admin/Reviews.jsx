import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();

  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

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
          t("adminReviews.errors.load")
      );
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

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
          t("adminReviews.errors.approve")
      );
    } finally {
      setProcessingId(null);
    }
  };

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
          t("adminReviews.errors.unapprove")
      );
    } finally {
      setProcessingId(null);
    }
  };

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
          t("adminReviews.errors.delete")
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-full bg-coffee-bg">
      <div className="border-b border-coffee-dark/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <HiStar aria-hidden="true" className="text-xl text-warm-gold" />

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-copper">
                  {t("adminReviews.eyebrow")}
                </p>
              </div>

              <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-coffee-dark sm:text-3xl">
                {t("adminReviews.title")}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-coffee-muted">
                {t("adminReviews.description")}
              </p>
            </div>

            <button
              type="button"
              onClick={loadReviews}
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-lg border border-coffee-dark/10 bg-white px-4 py-2.5 text-xs font-semibold text-coffee-dark shadow-sm transition-all duration-200 hover:bg-coffee-surface disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              <span className={isLoading ? "mr-2 animate-spin" : "mr-2"}>
                ↻
              </span>

              {t("adminReviews.refresh")}
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <HiExclamationTriangle aria-hidden="true" className="mt-0.5 shrink-0 text-lg" />

            <div className="flex-1">
              <p className="font-semibold">
                {t("adminReviews.somethingWentWrong")}
              </p>

              <p className="mt-1 text-xs leading-5">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label={t("adminReviews.dismissError")}
              className="shrink-0 text-red-500 transition-colors hover:text-red-700"
            >
              <HiXMark aria-hidden="true" className="text-lg" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <StatCard
            label={t("adminReviews.stats.total")}
            value={reviews.length}
            icon={HiStar}
          />

          <StatCard
            label={t("adminReviews.stats.pending")}
            value={pendingReviews.length}
            icon={HiClock}
            accent="copper"
          />

          <StatCard
            label={t("adminReviews.stats.approved")}
            value={approvedReviews.length}
            icon={HiCheckCircle}
            accent="green"
          />
        </div>

        <div className="mt-8 border-b border-coffee-dark/10">
          <div className="flex gap-6 overflow-x-auto">
            <ReviewTab
              active={activeTab === "pending"}
              onClick={() => setActiveTab("pending")}
              icon={HiClock}
              label={t("adminReviews.tabs.pending")}
              count={pendingReviews.length}
            />

            <ReviewTab
              active={activeTab === "approved"}
              onClick={() => setActiveTab("approved")}
              icon={HiCheckCircle}
              label={t("adminReviews.tabs.approved")}
              count={approvedReviews.length}
            />
          </div>
        </div>

        <div className="mt-6">
          {isLoading ? (
            <ReviewsSkeleton />
          ) : visibleReviews.length === 0 ? (
            <EmptyReviews type={activeTab} />
          ) : (
            <div className="space-y-4">
              {visibleReviews.map((review) => (
                <ReviewCard
                  key={getReviewId(review)}
                  review={review}
                  isProcessing={processingId === getReviewId(review)}
                  onApprove={handleApprove}
                  onUnapprove={handleUnapprove}
                  onDelete={() => setDeleteTarget(review)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {deleteTarget && (
        <DeleteModal
          review={deleteTarget}
          isDeleting={processingId === getReviewId(deleteTarget)}
          onCancel={() => !processingId && setDeleteTarget(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

const getReviewId = (review) =>
  review?._id || review?.id;

const getMenuName = (review, t) => {
  if (
    typeof review?.menuItem === "object" &&
    review?.menuItem !== null
  ) {
    return (
      review.menuItem.name ||
      review.menuItem.title ||
      t("adminReviews.menuItem")
    );
  }

  return t("adminReviews.menuItem");
};

const formatReviewDate = (date, t) => {
  if (!date) {
    return t("adminReviews.unknownDate");
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return t("adminReviews.unknownDate");
  }

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsedDate);
};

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
    <div className="rounded-xl border border-coffee-dark/10 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-coffee-muted">
            {label}
          </p>

          <p className="mt-2 font-display text-2xl font-semibold text-coffee-dark">
            {value}
          </p>
        </div>

        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${styles.container}`}>
          <Icon aria-hidden="true" className={`text-xl ${styles.icon}`} />
        </div>
      </div>
    </div>
  );
};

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
      className={`relative flex shrink-0 items-center gap-2 pb-3 text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${active ? "text-ethiopian-green" : "text-coffee-muted hover:text-coffee-dark"}`}
    >
      <Icon aria-hidden="true" className="text-base" />

      <span>{label}</span>

      <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${active ? "bg-ethiopian-green/10 text-ethiopian-green" : "bg-coffee-surface text-coffee-muted"}`}>
        {count}
      </span>

      {active && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-ethiopian-green"
        />
      )}
    </button>
  );
};

const ReviewCard = ({
  review,
  isProcessing,
  onApprove,
  onUnapprove,
  onDelete,
}) => {
  const { t } = useTranslation();

  const reviewId = getReviewId(review);

  const rating = Math.min(
    5,
    Math.max(0, Number(review?.rating) || 0)
  );

  return (
    <article className="rounded-2xl border border-coffee-dark/10 bg-white p-4 shadow-sm transition-shadow duration-200 sm:p-5 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 font-display text-sm font-semibold text-ethiopian-green">
            {String(review?.name || "C").charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="text-sm font-semibold text-coffee-dark">
                {review?.name || t("adminReviews.anonymous")}
              </h2>

              {review?.isApproved ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-ethiopian-green/10 px-2 py-0.5 text-[9px] font-bold text-ethiopian-green">
                  <HiCheck aria-hidden="true" className="text-[10px]" />
                  {t("adminReviews.status.approved")}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-copper/10 px-2 py-0.5 text-[9px] font-bold text-copper">
                  <HiClock aria-hidden="true" className="text-[10px]" />
                  {t("adminReviews.status.pending")}
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-coffee-muted">
              <span>{getMenuName(review, t)}</span>

              <span aria-hidden="true">·</span>

              <span>{formatReviewDate(review?.createdAt, t)}</span>
            </div>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-0.5"
          aria-label={t("adminReviews.ratingAriaLabel", { rating })}
        >
          {[1, 2, 3, 4, 5].map((star) =>
            star <= rating ? (
              <HiStar
                key={star}
                aria-hidden="true"
                className="text-base text-warm-gold"
              />
            ) : (
              <HiOutlineStar
                key={star}
                aria-hidden="true"
                className="text-base text-coffee-dark/20"
              />
            )
          )}
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-coffee-bg p-4">
        <p className="text-sm leading-6 text-coffee-text">
          “{review?.description || t("adminReviews.noReviewText")}”
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
        {review?.isApproved ? (
          <button
            type="button"
            onClick={() => onUnapprove(reviewId)}
            disabled={isProcessing}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-coffee-dark/10 bg-white px-4 py-2.5 text-xs font-semibold text-coffee-muted transition-all duration-200 hover:border-copper/30 hover:bg-copper/5 hover:text-copper disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            {isProcessing ? (
              <LoadingSpinner />
            ) : (
              <HiXMark aria-hidden="true" className="text-base" />
            )}

            {t("adminReviews.actions.unapprove")}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onApprove(reviewId)}
            disabled={isProcessing}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-ethiopian-green px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-ethiopian-green/90 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ethiopian-green focus-visible:ring-offset-2"
          >
            {isProcessing ? (
              <LoadingSpinner />
            ) : (
              <HiCheck aria-hidden="true" className="text-base" />
            )}

            {t("adminReviews.actions.approve")}
          </button>
        )}

        <button
          type="button"
          onClick={onDelete}
          disabled={isProcessing}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600 transition-all duration-200 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <HiTrash aria-hidden="true" className="text-base" />

          {t("adminReviews.actions.delete")}
        </button>
      </div>
    </article>
  );
};

const EmptyReviews = ({ type }) => {
  const { t } = useTranslation();

  const isPending = type === "pending";

  return (
    <div className="rounded-2xl border border-dashed border-coffee-dark/15 bg-white px-5 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-coffee-surface">
        {isPending ? (
          <HiClock aria-hidden="true" className="text-2xl text-copper" />
        ) : (
          <HiCheckCircle aria-hidden="true" className="text-2xl text-ethiopian-green" />
        )}
      </div>

      <h2 className="mt-4 font-display text-lg font-semibold text-coffee-dark">
        {isPending
          ? t("adminReviews.empty.pendingTitle")
          : t("adminReviews.empty.approvedTitle")}
      </h2>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-coffee-muted">
        {isPending
          ? t("adminReviews.empty.pendingDescription")
          : t("adminReviews.empty.approvedDescription")}
      </p>
    </div>
  );
};

const ReviewsSkeleton = () => {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-coffee-dark/10 bg-white p-5"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-coffee-surface" />

            <div className="flex-1">
              <div className="h-3 w-32 rounded bg-coffee-surface" />

              <div className="mt-2 h-2 w-48 rounded bg-coffee-surface" />
            </div>
          </div>

          <div className="mt-5 h-20 rounded-xl bg-coffee-bg" />
        </div>
      ))}
    </div>
  );
};

const DeleteModal = ({
  review,
  isDeleting,
  onCancel,
  onConfirm,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-review-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
          <HiTrash aria-hidden="true" className="text-xl text-red-600" />
        </div>

        <h2
          id="delete-review-title"
          className="mt-5 font-display text-xl font-semibold text-coffee-dark"
        >
          {t("adminReviews.deleteModal.title")}
        </h2>

        <p className="mt-2 text-sm leading-6 text-coffee-muted">
          {t("adminReviews.deleteModal.description")}
        </p>

        <div className="mt-5 rounded-xl bg-coffee-bg p-4">
          <p className="text-xs font-semibold text-coffee-dark">
            {review?.name || t("adminReviews.anonymous")}
          </p>

          <p className="mt-1 line-clamp-2 text-xs leading-5 text-coffee-muted">
            {review?.description || t("adminReviews.noReviewText")}
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="rounded-lg border border-coffee-dark/10 px-4 py-2.5 text-xs font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("adminReviews.deleteModal.cancel")}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting && <LoadingSpinner />}

            {isDeleting
              ? t("adminReviews.deleteModal.deleting")
              : t("adminReviews.deleteModal.deleteReview")}
          </button>
        </div>
      </div>
    </div>
  );
};

const LoadingSpinner = () => {
  return (
    <span
      aria-hidden="true"
      className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
};

export default Reviews;