import { useEffect } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";

const MenuItemModal = ({ item, onClose }) => {
  /* =========================================
     LOCK BODY SCROLL & ESCAPE KEY
  ========================================== */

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

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-item-title"
          aria-describedby="modal-item-description"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6 lg:p-10"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          {/* MODAL CARD */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[24px] bg-coffee-bg shadow-coffee-medium sm:max-w-3xl sm:rounded-coffee-xl lg:max-h-[85vh] lg:max-w-5xl lg:flex-row"
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              aria-label="Close item details"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-coffee-white/90 text-coffee-dark shadow-coffee-soft transition-all duration-300 hover:bg-coffee hover:text-coffee-white focus:outline-none focus:ring-2 focus:ring-copper sm:right-5 sm:top-5"
            >
              <HiXMark aria-hidden="true" className="text-xl" />
            </button>

            {/* IMAGE SECTION */}
            <div className="relative h-64 shrink-0 overflow-hidden bg-coffee-surface sm:h-80 lg:h-auto lg:w-1/2">
              <motion.img
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8 }}
                src={item.image}
                alt={item.name}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />

              {/* Image Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />

              {/* Category Badge */}
              <div className="absolute bottom-5 left-5 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-md">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
                  {item.category}
                </span>
              </div>
            </div>

            {/* CONTENT SECTION */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-7 sm:px-8 sm:py-9 lg:w-1/2 lg:px-10 lg:py-12">
              {/* Eyebrow */}
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
                Wude Menu
              </span>

              {/* Title & Price */}
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h2
                  id="modal-item-title"
                  className="max-w-md font-display text-3xl leading-tight text-coffee-dark sm:text-4xl lg:text-5xl"
                >
                  {item.name}
                </h2>

                <span className="shrink-0 font-display text-xl font-semibold text-copper sm:text-2xl">
                  {item.price} ETB
                </span>
              </div>

              {/* Divider */}
              <div
                aria-hidden="true"
                className="my-6 h-px w-full bg-coffee-dark/10"
              />

              {/* Description */}
              <p
                id="modal-item-description"
                className="text-sm leading-7 text-coffee-muted sm:text-base"
              >
                {item.description}
              </p>

              {/* Ingredients List */}
              {item.ingredients && item.ingredients.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-display text-xl text-coffee-dark">
                    Ingredients
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.ingredients.map((ingredient) => (
                      <span
                        key={ingredient}
                        className="rounded-full border border-coffee-dark/10 bg-coffee-surface/60 px-3 py-2 text-xs text-coffee-muted"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="mt-auto pt-8">
                <div className="flex items-center gap-3 border-t border-coffee-dark/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 text-ethiopian-green"
                  >
                    ✓
                  </span>

                  <p className="text-xs leading-5 text-coffee-muted">
                    Prepared fresh with carefully selected ingredients.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

MenuItemModal.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.string),
  }),
  onClose: PropTypes.func.isRequired,
};

export default MenuItemModal;