import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiArrowDown,
  HiArrowUp,
  HiArrowPath,
  HiExclamationTriangle,
  HiStar,
  HiOutlineStar,
} from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import { getMenuItems } from "../../api/menu";
import { getMenuItemRating } from "../../api/reviews";
import MenuItemModal from "./MenuItemModal";

const formatCategoryName = (category) => {
  return category
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const MenuCategories = () => {
  const { t } = useTranslation();
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadMenu = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await getMenuItems();

        if (!isMounted) return;

        setMenuItems(response?.menuItems || []);
      } catch (requestError) {
        console.error("Failed to load menu:", requestError);

        if (isMounted) {
          setError(
            requestError?.message || t("menuCategories.errorDefault")
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, [t]);

  const handleRetry = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getMenuItems();

      setMenuItems(response?.menuItems || []);
    } catch (requestError) {
      console.error("Failed to reload menu:", requestError);

      setError(
        requestError?.message || t("menuCategories.errorDefault")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const categories = useMemo(() => {
    const categoryMap = new Map();

    menuItems
      .filter((item) => item?.isAvailable ?? true)
      .forEach((item) => {
        const category = item?.category?.trim().toLowerCase();

        if (!category) return;

        if (!categoryMap.has(category)) {
          const translationKey = `menuCategories.categories.${category}`;
          const translatedName = t(translationKey);

          categoryMap.set(category, {
            id: category,
            name:
              translatedName === translationKey
                ? formatCategoryName(category)
                : translatedName,
            eyebrow: t("menuCategories.categoryEyebrow"),
            description: t("menuCategories.categoryDescription", {
              category:
                translatedName === translationKey
                  ? formatCategoryName(category).toLowerCase()
                  : translatedName.toLowerCase(),
            }),
          });
        }
      });

    return Array.from(categoryMap.values());
  }, [menuItems, t]);

  return (
    <section
      aria-labelledby="menu-categories-heading"
      className="bg-[#F8F6F0] px-4 py-10 sm:px-6 sm:py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C5E3C]">
            {t("menuCategories.headerEyebrow")}
          </span>

          <h2
            id="menu-categories-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D211A] sm:text-5xl"
          >
            {t("menuCategories.titleFirst")}{" "}
            <span className="italic text-[#006B3F]">
              {t("menuCategories.titleHighlight")}
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm text-[#665A52] sm:text-base">
            {t("menuCategories.description")}
          </p>
        </header>

        {!isLoading && !error && categories.length > 0 && (
          <nav
            aria-label={t("menuCategories.navigationAriaLabel")}
            className="mx-auto mt-6 w-full max-w-full sm:mt-10 sm:w-fit"
          >
            <div className="flex max-w-full gap-2 overflow-x-auto rounded-full border border-stone-200/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-md scrollbar-none">
              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`#category-${category.id}`}
                  className="group flex shrink-0 items-center justify-center rounded-full px-5 py-2.5 text-xs font-bold text-[#4A3E37] transition-all duration-300 hover:bg-[#006B3F] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#006B3F]"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </nav>
        )}

        {isLoading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="h-9 w-9 animate-spin rounded-full border-3 border-stone-300 border-t-[#006B3F]" />
              <p className="mt-4 text-xs font-medium text-[#665A52]">
                {t("menuCategories.loading")}
              </p>
            </div>
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            className="mx-auto mt-10 max-w-lg rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm"
          >
            <HiExclamationTriangle className="mx-auto text-4xl text-red-500" />

            <h3 className="mt-3 font-display text-xl font-bold text-[#2D211A]">
              {t("menuCategories.errorTitle")}
            </h3>

            <p className="mt-2 text-xs text-[#665A52]">{error}</p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#006B3F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#005230]"
            >
              <HiArrowPath />
              {t("menuCategories.tryAgain")}
            </button>
          </div>
        )}

        {!isLoading && !error && categories.length === 0 && (
          <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
            <h3 className="font-display text-xl font-bold text-[#2D211A]">
              {t("menuCategories.emptyTitle")}
            </h3>

            <p className="mt-2 text-xs text-[#665A52]">
              {t("menuCategories.emptyDescription")}
            </p>
          </div>
        )}

        {!isLoading && !error && categories.length > 0 && (
          <div className="mt-10 space-y-12 sm:mt-16 sm:space-y-20">
            {categories.map((category, index) => (
              <MenuCategorySection
                key={category.id}
                category={category}
                index={index}
                menuItems={menuItems}
                onItemClick={setSelectedItem}
              />
            ))}
          </div>
        )}
      </div>

      <MenuItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};

const MenuCategorySection = ({
  category,
  index,
  menuItems,
  onItemClick,
}) => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);

  const items = menuItems.filter(
    (item) =>
      item?.category?.trim().toLowerCase() === category.id &&
      (item?.isAvailable ?? true)
  );

  const visibleItems = showAll ? items : items.slice(0, 6);

  return (
    <section
      id={`category-${category.id}`}
      aria-labelledby={`category-heading-${category.id}`}
      className="scroll-mt-24"
    >
      <header className="mb-5 sm:mb-8">
        <h3
          id={`category-heading-${category.id}`}
          className="font-display text-2xl font-bold text-[#006B3F] sm:text-4xl"
        >
          {category.name}
        </h3>
      </header>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white px-5 py-8 text-center">
          <p className="font-display text-lg font-medium text-[#2D211A]">
            {t("menuCategories.nothingHere")}
          </p>

          <p className="mt-1 text-xs text-[#665A52]">
            {t("menuCategories.categoryEmpty", {
              category: category.name.toLowerCase(),
            })}
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visibleItems.map((item, itemIndex) => (
              <div
                key={item._id}
                className={
                  !showAll && itemIndex >= 3 ? "hidden sm:block" : "block"
                }
              >
                <MenuItem
                  item={item}
                  index={itemIndex}
                  onClick={() => onItemClick(item)}
                />
              </div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {items.length > 3 && (
        <div className="mt-6 flex justify-center sm:mt-8">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            className="group inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-2.5 text-xs font-bold text-[#2D211A] shadow-sm transition-all duration-300 hover:border-[#006B3F] hover:text-[#006B3F]"
          >
            <span>
              {showAll
                ? t("menuCategories.showLess", {
                    category: category.name,
                  })
                : t("menuCategories.viewMore", {
                    category: category.name,
                  })}
            </span>

            {showAll ? (
              <HiArrowUp className="text-sm" />
            ) : (
              <HiArrowDown className="text-sm" />
            )}
          </motion.button>
        </div>
      )}
    </section>
  );
};

const MenuItem = ({ item, index, onClick }) => {
  const { t } = useTranslation();

  const [ratingData, setRatingData] = useState({
    averageRating: 0,
    reviewCount: 0,
    loading: true,
  });

  const itemId = item?._id || item?.id;

  useEffect(() => {
    let isMounted = true;

    if (!itemId) return;

    const fetchRating = async () => {
      try {
        const ratingResponse = await getMenuItemRating(itemId);

        if (!isMounted) return;

        setRatingData({
          averageRating: Number(ratingResponse?.averageRating || 0),
          reviewCount: Number(ratingResponse?.reviewCount || 0),
          loading: false,
        });
      } catch {
        if (isMounted) {
          setRatingData({
            averageRating: 0,
            reviewCount: 0,
            loading: false,
          });
        }
      }
    };

    fetchRating();

    return () => {
      isMounted = false;
    };
  }, [itemId]);

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5 text-amber-400">
        {[1, 2, 3, 4, 5].map((star) =>
          star <= Math.round(rating) ? (
            <HiStar key={star} className="text-xs" />
          ) : (
            <HiOutlineStar key={star} className="text-xs text-stone-300" />
          )
        )}
      </div>
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={t("menuCategories.viewDetails", {
        name: item.name,
      })}
      className="group cursor-pointer focus:outline-none"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-stone-100 bg-white p-3.5 shadow-sm transition-all duration-300 hover:shadow-md sm:hidden">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-stone-100">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-2 text-center text-[10px] text-stone-400">
              {t("menuCategories.noImage")}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <h4 className="font-display text-lg font-bold leading-snug text-[#006B3F]">
            {item.name}
          </h4>

          {ratingData.reviewCount > 0 && (
            <div className="mt-1 flex items-center gap-1.5">
              {renderStars(ratingData.averageRating)}

              <span className="text-[11px] font-semibold text-stone-700">
                {ratingData.averageRating.toFixed(1)}{" "}
                <span className="text-stone-400">
                  ({ratingData.reviewCount})
                </span>
              </span>
            </div>
          )}

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#665A52]">
            {item.description}
          </p>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#006B3F]">
              {item.price} ETB
            </span>
          </div>
        </div>
      </div>

      <div className="hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md sm:block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-stone-400">
              {t("menuCategories.noImageAvailable")}
            </div>
          )}

          <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#006B3F] shadow-sm">
            {item.price} ETB
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-xl font-bold text-[#006B3F]">
              {item.name}
            </h4>

            <div className="flex shrink-0 items-center gap-1 rounded-md border border-amber-200/60 bg-amber-50 px-2 py-0.5">
              <HiStar className="text-xs text-amber-400" />

              <span className="text-xs font-bold text-stone-800">
                {ratingData.reviewCount > 0 ? (
                  <>
                    {ratingData.averageRating.toFixed(1)}{" "}
                    <span className="font-normal text-stone-400">
                      ({ratingData.reviewCount})
                    </span>
                  </>
                ) : (
                  <span className="text-[10px] font-medium text-stone-400">
                    {t("menuCategories.new")}
                  </span>
                )}
              </span>
            </div>
          </div>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#665A52]">
            {item.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
};

MenuCategorySection.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  menuItems: PropTypes.arrayOf(PropTypes.object).isRequired,
  onItemClick: PropTypes.func.isRequired,
};

MenuItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string,
    description: PropTypes.string.isRequired,
    isAvailable: PropTypes.bool,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default MenuCategories;