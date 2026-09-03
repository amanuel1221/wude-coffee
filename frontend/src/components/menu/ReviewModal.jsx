import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiXMark,
  HiStar,
  HiOutlineStar,
  HiCheckCircle,
} from "react-icons/hi2";

import { createReview } from "../../api/reviews";

const ReviewModal = ({
  item,
  isOpen,
  onClose,
  onSubmitted,
}) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [description, setDescription] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | BODY SCROLL + ESCAPE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen, onClose, isSubmitting]);

  /*
  |--------------------------------------------------------------------------
  | RESET FORM
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (isOpen) {
      setName("");
      setRating(0);
      setHoverRating(0);
      setDescription("");
      setError("");
      setSuccess(false);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  /*
  |--------------------------------------------------------------------------
  | SUBMIT REVIEW
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    const menuItemId = item?._id || item?.id;

    if (!menuItemId) {
      setError("Menu item could not be identified.");
      return;
    }

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (rating < 1 || rating > 5) {
      setError("Please select a rating from 1 to 5 stars.");
      return;
    }

    if (!description.trim()) {
      setError("Please write a short review.");
      return;
    }

    if (description.trim().length < 3) {
      setError(
        "Your review should contain at least 3 characters."
      );
      return;
    }

    try {
      setIsSubmitting(true);

      await createReview({
        menuItem: menuItemId,
        name: name.trim(),
        rating,
        description: description.trim(),
      });

      setSuccess(true);

      if (onSubmitted) {
        onSubmitted();
      }
    } catch (error) {
      console.error("Submit review error:", error);

      setError(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | CLOSE AFTER SUCCESS
  |--------------------------------------------------------------------------
  */

  const handleSuccessClose = () => {
    onClose();
  };

  const displayedRating =
    hoverRating || rating;

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !isSubmitting
            ) {
              onClose();
            }
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-coffee-bg shadow-coffee-medium"
          >
            {/* =========================================================
                CLOSE
            ========================================================== */}

            <button
              type="button"
              aria-label="Close review form"
              onClick={onClose}
              disabled={isSubmitting}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-coffee-white/90 text-coffee-dark shadow-coffee-soft transition-all duration-300 hover:bg-coffee hover:text-coffee-white disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-copper"
            >
              <HiXMark
                aria-hidden="true"
                className="text-lg"
              />
            </button>

            {/* =========================================================
                CONTENT
            ========================================================== */}

            <div className="p-5 sm:p-7">
              {!success ? (
                <>
                  {/* HEADER */}

                  <div className="pr-10">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
                      Share Your Experience
                    </span>

                    <h2
                      id="review-modal-title"
                      className="mt-2 font-display text-2xl leading-tight text-coffee-dark sm:text-3xl"
                    >
                      Rate {item.name}
                    </h2>

                    <p className="mt-2 text-xs leading-5 text-coffee-muted sm:text-sm">
                      Tell us what you think about this
                      menu item.
                    </p>
                  </div>

                  {/* FORM */}

                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                  >
                    {/* NAME */}

                    <div>
                      <label
                        htmlFor="review-name"
                        className="text-xs font-semibold text-coffee-dark"
                      >
                        Your Name
                      </label>

                      <input
                        id="review-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                          setName(event.target.value)
                        }
                        placeholder="Enter your name"
                        maxLength={50}
                        disabled={isSubmitting}
                        className="mt-2 w-full rounded-xl border border-coffee-dark/10 bg-coffee-white px-4 py-3 text-sm text-coffee-dark outline-none transition-all placeholder:text-coffee-muted/60 focus:border-copper focus:ring-2 focus:ring-copper/10 disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {/* RATING */}

                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-coffee-dark">
                          Your Rating
                        </label>

                        <span className="text-xs text-coffee-muted">
                          {rating > 0
                            ? `${rating}/5`
                            : "Select a rating"}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(
                          (star) => {
                            const isActive =
                              star <= displayedRating;

                            return (
                              <button
                                key={star}
                                type="button"
                                aria-label={`${star} star${
                                  star > 1
                                    ? "s"
                                    : ""
                                }`}
                                onClick={() =>
                                  setRating(star)
                                }
                                onMouseEnter={() =>
                                  setHoverRating(star)
                                }
                                onMouseLeave={() =>
                                  setHoverRating(0)
                                }
                                disabled={isSubmitting}
                                className="rounded-lg p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-copper/30 disabled:cursor-not-allowed"
                              >
                                {isActive ? (
                                  <HiStar
                                    aria-hidden="true"
                                    className="text-3xl text-warm-gold sm:text-4xl"
                                  />
                                ) : (
                                  <HiOutlineStar
                                    aria-hidden="true"
                                    className="text-3xl text-coffee-muted/35 sm:text-4xl"
                                  />
                                )}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    {/* DESCRIPTION */}

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="review-description"
                          className="text-xs font-semibold text-coffee-dark"
                        >
                          Your Review
                        </label>

                        <span className="text-[10px] text-coffee-muted">
                          {description.length}/500
                        </span>
                      </div>

                      <textarea
                        id="review-description"
                        value={description}
                        onChange={(event) =>
                          setDescription(
                            event.target.value
                          )
                        }
                        placeholder="How was your experience?"
                        maxLength={500}
                        rows={5}
                        disabled={isSubmitting}
                        className="mt-2 w-full resize-none rounded-xl border border-coffee-dark/10 bg-coffee-white px-4 py-3 text-sm leading-6 text-coffee-dark outline-none transition-all placeholder:text-coffee-muted/60 focus:border-copper focus:ring-2 focus:ring-copper/10 disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {/* ERROR */}

                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            height: 0,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="rounded-xl border border-red-900/10 bg-red-50 px-4 py-3 text-xs leading-5 text-red-800">
                            {error}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* INFO */}

                    <div className="flex items-start gap-3 rounded-xl bg-ethiopian-green/5 p-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 text-xs text-ethiopian-green"
                      >
                        ✓
                      </span>

                      <p className="text-[11px] leading-5 text-coffee-muted">
                        Your review will be checked by our
                        team before it appears publicly.
                      </p>
                    </div>

                    {/* BUTTONS */}

                    <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="rounded-full border border-coffee-dark/10 px-5 py-3 text-xs font-semibold text-coffee-dark transition-all duration-300 hover:bg-coffee-surface disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-ethiopian-green px-6 py-3 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-ethiopian-green/90 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                            Submitting...
                          </>
                        ) : (
                          <>
                            <HiStar
                              aria-hidden="true"
                              className="text-base text-warm-gold"
                            />

                            Submit Review
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                /* =======================================================
                   SUCCESS
                ======================================================== */

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="flex flex-col items-center px-3 py-8 text-center sm:py-12"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ethiopian-green/10">
                    <HiCheckCircle
                      aria-hidden="true"
                      className="text-4xl text-ethiopian-green"
                    />
                  </div>

                  <span className="mt-5 text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
                    Thank You
                  </span>

                  <h2 className="mt-2 font-display text-2xl text-coffee-dark sm:text-3xl">
                    Review Submitted
                  </h2>

                  <p className="mt-3 max-w-sm text-sm leading-6 text-coffee-muted">
                    Thanks for sharing your experience.
                    Your review has been submitted and is
                    waiting for approval.
                  </p>

                  <button
                    type="button"
                    onClick={handleSuccessClose}
                    className="mt-7 rounded-full bg-ethiopian-green px-7 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ethiopian-green/90 focus:outline-none focus:ring-2 focus:ring-ethiopian-green/30"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

ReviewModal.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    _id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.object,
    ]),
    name: PropTypes.string.isRequired,
  }),

  isOpen: PropTypes.bool.isRequired,

  onClose: PropTypes.func.isRequired,

  onSubmitted: PropTypes.func,
};

export default ReviewModal;