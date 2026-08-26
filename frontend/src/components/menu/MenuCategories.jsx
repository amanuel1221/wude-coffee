import { useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowDown, HiArrowUp } from "react-icons/hi2";

import menuData from "../../data/menuData";
import MenuItemModal from "./MenuItemModal";

const categories = [
  {
    id: "drinks",
    name: "Drinks",
    eyebrow: "The Coffee House",
    description:
      "From Ethiopian espresso to refreshing drinks, discover something made to slow the moment down.",
  },
  {
    id: "specials",
    name: "Specials",
    eyebrow: "Wude Favorites",
    description:
      "A selection of house favorites, signature creations, and things our guests love.",
  },
  {
    id: "breakfast",
    name: "Breakfast",
    eyebrow: "Start Slowly",
    description:
      "Comforting breakfast plates prepared with fresh ingredients and simple flavors.",
  },
  {
    id: "sauce",
    name: "Sauce",
    eyebrow: "House Made",
    description:
      "Our collection of flavorful sauces made to complement your meal.",
  },
];

const MenuCategories = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      aria-labelledby="menu-categories-heading"
      className="bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-2xl text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
            Explore Everything
          </span>

          <h2
            id="menu-categories-heading"
            className="mt-3 font-display text-4xl leading-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            Made for every
            <span className="italic text-copper"> moment.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-coffee-muted sm:text-base">
            Take your time and explore the Wude menu. Start with coffee, stay
            for everything else.
          </p>
        </header>

        <nav
          aria-label="Menu categories navigation"
          className="top-20 z-30 mx-auto mt-10 w-fit max-w-full sm:top-24 sm:mt-12"
        >
          <div className="flex max-w-full overflow-x-auto rounded-full border border-coffee-dark/10 bg-coffee-white/90 p-1 shadow-coffee-soft backdrop-blur-md scrollbar-none">
            {categories.map((category, index) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="group flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-coffee-muted transition-all duration-300 hover:bg-coffee hover:text-coffee-white focus:outline-none focus:ring-2 focus:ring-copper sm:px-5 sm:py-3"
              >
                <span
                  aria-hidden="true"
                  className="text-[9px] text-copper transition-colors duration-300 group-hover:text-warm-gold"
                >
                  0{index + 1}
                </span>
                {category.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28 md:mt-24 md:space-y-32">
          {categories.map((category, index) => (
            <MenuCategorySection
              key={category.id}
              category={category}
              index={index}
              onItemClick={setSelectedItem}
            />
          ))}
        </div>
      </div>

      <MenuItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};

const MenuCategorySection = ({ category, index, onItemClick }) => {
  const [showAll, setShowAll] = useState(false);

  const items = menuData.filter((item) => item.category === category.id);
  const visibleItems = showAll ? items : items.slice(0, 6);

  return (
    <section
      id={category.id}
      aria-labelledby={`category-heading-${category.id}`}
      className="scroll-mt-32 sm:scroll-mt-36"
    >
      <header className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper"
            >
              0{index + 1}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-copper/40" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
              {category.eyebrow}
            </span>
          </div>

          <h3
            id={`category-heading-${category.id}`}
            className="mt-3 font-display text-4xl text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {category.name}
          </h3>
        </div>

        <p className="max-w-md text-sm leading-6 text-coffee-muted md:pb-1">
          {category.description}
        </p>
      </header>

      <motion.div
        layout
        className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visibleItems.map((item, itemIndex) => (
            <MenuItem
              key={item.id}
              item={item}
              index={itemIndex}
              onClick={() => onItemClick(item)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {items.length > 6 && (
        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            aria-controls={`category-heading-${category.id}`}
            className="group inline-flex items-center gap-3 rounded-coffee-md bg-coffee px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-coffee-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee-dark hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-copper sm:px-7 sm:py-4"
          >
            <span>
              {showAll
                ? `Show Less ${category.name}`
                : `View More ${category.name}`}
            </span>

            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-warm-gold"
            >
              {showAll ? (
                <HiArrowUp className="text-sm" />
              ) : (
                <HiArrowDown className="text-sm" />
              )}
            </span>
          </motion.button>
        </div>
      )}
    </section>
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
  onItemClick: PropTypes.func.isRequired,
};

const MenuItem = ({ item, index, onClick }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.name}`}
      className="group cursor-pointer focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-coffee-lg bg-coffee-surface">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
        />

        <div className="absolute right-3 top-3 rounded-full bg-coffee-white/95 px-3 py-1.5 text-xs font-semibold text-coffee-dark shadow-coffee-soft">
          {item.price} ETB
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-3 left-3 flex translate-y-2 items-center gap-2 rounded-full bg-coffee/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          View details
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-start justify-between gap-4">
          <h4 className="font-display text-xl leading-tight text-coffee-dark sm:text-2xl">
            {item.name}
          </h4>

          <span
            aria-hidden="true"
            className="mt-1 shrink-0 text-[9px] font-semibold uppercase tracking-[0.15em] text-copper opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            View
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-coffee-muted">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
};

MenuItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default MenuCategories;