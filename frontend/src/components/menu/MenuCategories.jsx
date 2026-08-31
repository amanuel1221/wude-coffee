import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  HiArrowDown,
  HiArrowUp,
  HiArrowPath,
  HiExclamationTriangle,
} from "react-icons/hi2";

import { getMenuItems } from "../../api/menu";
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
  const [menuItems, setMenuItems] =
    useState([]);

  const [selectedItem, setSelectedItem] =
    useState(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // ========================================
  // LOAD MENU FROM BACKEND
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const loadMenu = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response =
          await getMenuItems();

        if (!isMounted) {
          return;
        }

        setMenuItems(
          response.menuItems || []
        );
      } catch (requestError) {
        console.error(
          "Failed to load menu:",
          requestError
        );

        if (isMounted) {
          setError(
            requestError.message ||
              "We couldn't load the menu right now."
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
  }, []);


  // ========================================
  // RETRY
  // ========================================

  const handleRetry = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response =
        await getMenuItems();

      setMenuItems(
        response.menuItems || []
      );
    } catch (requestError) {
      console.error(
        "Failed to reload menu:",
        requestError
      );

      setError(
        requestError.message ||
          "We couldn't load the menu right now."
      );
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <section
      aria-labelledby="menu-categories-heading"
      className="
        bg-coffee-bg
        px-5
        py-20

        sm:px-6
        sm:py-24

        md:px-8
        md:py-28

        lg:px-10
        lg:py-32
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* =====================================
            HEADER
        ====================================== */}

        <header className="mx-auto max-w-2xl text-center">
          <span
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-copper
            "
          >
            Explore Everything
          </span>

          <h2
            id="menu-categories-heading"
            className="
              mt-3
              font-display
              text-4xl
              leading-tight
              text-coffee-dark

              sm:text-5xl

              md:text-6xl
            "
          >
            Made for every
            <span className="italic text-copper">
              {" "}
              moment.
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-lg
              text-sm
              leading-7
              text-coffee-muted

              sm:text-base
            "
          >
            Take your time and explore the
            Wude menu. Start with coffee,
            stay for everything else.
          </p>
        </header>


        {/* =====================================
            CATEGORY NAVIGATION
        ====================================== */}

        <nav
          aria-label="Menu categories navigation"
          className="
            mx-auto
            mt-10
            w-fit
            max-w-full

            sm:mt-12
          "
        >
          <div
            className="
              flex
              max-w-full
              overflow-x-auto
              rounded-full
              border
              border-coffee-dark/10
              bg-coffee-white/90
              p-1
              shadow-coffee-soft
              backdrop-blur-md
              scrollbar-none
            "
          >
            {categories.map(
              (category, index) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="
                    group
                    flex
                    shrink-0
                    items-center
                    gap-2
                    rounded-full
                    px-4
                    py-2.5
                    text-xs
                    font-semibold
                    text-coffee-muted
                    transition-all
                    duration-300

                    hover:bg-coffee
                    hover:text-coffee-white

                    focus:outline-none
                    focus:ring-2
                    focus:ring-copper

                    sm:px-5
                    sm:py-3
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      text-[9px]
                      text-copper
                      transition-colors
                      duration-300

                      group-hover:text-warm-gold
                    "
                  >
                    {String(
                      index + 1
                    ).padStart(2, "0")}
                  </span>

                  {category.name}
                </a>
              )
            )}
          </div>
        </nav>


        {/* =====================================
            LOADING
        ====================================== */}

        {isLoading && (
          <div
            className="
              flex
              min-h-[400px]
              items-center
              justify-center
            "
          >
            <div
              className="
                flex
                flex-col
                items-center
              "
            >
              <div
                className="
                  h-8
                  w-8
                  animate-spin
                  rounded-full
                  border-2
                  border-coffee-dark/15
                  border-t-ethiopian-green
                "
              />

              <p
                className="
                  mt-4
                  text-xs
                  text-coffee-muted
                "
              >
                Loading our menu...
              </p>
            </div>
          </div>
        )}


        {/* =====================================
            ERROR
        ====================================== */}

        {!isLoading && error && (
          <div
            role="alert"
            className="
              mx-auto
              mt-16
              max-w-lg
              rounded-2xl
              border
              border-red-200
              bg-white
              p-8
              text-center
              shadow-coffee-soft
            "
          >
            <HiExclamationTriangle
              className="
                mx-auto
                text-4xl
                text-red-400
              "
            />

            <h3
              className="
                mt-4
                font-display
                text-2xl
                text-coffee-dark
              "
            >
              Menu temporarily unavailable
            </h3>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-coffee-muted
              "
            >
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-coffee-md
                bg-ethiopian-green
                px-5
                py-3
                text-xs
                font-semibold
                text-white
                transition-colors

                hover:bg-coffee-dark
              "
            >
              <HiArrowPath />

              Try Again
            </button>
          </div>
        )}


        {/* =====================================
            CATEGORIES
        ====================================== */}

        {!isLoading &&
          !error && (
            <div
              className="
                mt-16
                space-y-24

                sm:mt-20
                sm:space-y-28

                md:mt-24
                md:space-y-32
              "
            >
              {categories.map(
                (category, index) => (
                  <MenuCategorySection
                    key={category.id}
                    category={category}
                    index={index}
                    menuItems={menuItems}
                    onItemClick={
                      setSelectedItem
                    }
                  />
                )
              )}
            </div>
          )}
      </div>


      {/* =====================================
          ITEM MODAL
      ====================================== */}

      <MenuItemModal
        item={selectedItem}
        onClose={() =>
          setSelectedItem(null)
        }
      />
    </section>
  );
};


// =====================================================
// CATEGORY SECTION
// =====================================================

const MenuCategorySection = ({
  category,
  index,
  menuItems,
  onItemClick,
}) => {
  const [showAll, setShowAll] =
    useState(false);

  const items = menuItems.filter(
    (item) =>
      item.category === category.id &&
      (item.isAvailable ?? true)
  );

  const visibleItems = showAll
    ? items
    : items.slice(0, 6);


  return (
    <section
      id={category.id}
      aria-labelledby={`category-heading-${category.id}`}
      className="
        scroll-mt-32

        sm:scroll-mt-36
      "
    >

      {/* ====================================
          CATEGORY HEADER
      ===================================== */}

      <header
        className="
          mb-8
          flex
          flex-col
          gap-4

          md:mb-10
          md:flex-row
          md:items-end
          md:justify-between
        "
      >
        <div>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <span
              aria-hidden="true"
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-copper
              "
            >
              {String(
                index + 1
              ).padStart(2, "0")}
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-copper/40
              "
            />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-coffee-muted
              "
            >
              {category.eyebrow}
            </span>
          </div>

          <h3
            id={`category-heading-${category.id}`}
            className="
              mt-3
              font-display
              text-4xl
              text-coffee-dark

              sm:text-5xl

              md:text-6xl
            "
          >
            {category.name}
          </h3>
        </div>

        <p
          className="
            max-w-md
            text-sm
            leading-6
            text-coffee-muted

            md:pb-1
          "
        >
          {category.description}
        </p>
      </header>


      {/* ====================================
          EMPTY CATEGORY
      ===================================== */}

      {items.length === 0 ? (
        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-coffee-white
            px-5
            py-12
            text-center
          "
        >
          <p
            className="
              font-display
              text-2xl
              text-coffee-dark
            "
          >
            Nothing here yet.
          </p>

          <p
            className="
              mt-2
              text-sm
              text-coffee-muted
            "
          >
            Check back soon for more
            {` ${category.name.toLowerCase()}`}.
          </p>
        </div>
      ) : (

        /* ==================================
           MENU ITEMS
        =================================== */

        <motion.div
          layout
          className="
            grid
            grid-cols-1
            gap-x-6
            gap-y-8

            sm:grid-cols-2

            lg:grid-cols-3
            lg:gap-y-10
          "
        >
          <AnimatePresence
            initial={false}
            mode="popLayout"
          >
            {visibleItems.map(
              (item, itemIndex) => (
                <MenuItem
                  key={item._id}
                  item={item}
                  index={itemIndex}
                  onClick={() =>
                    onItemClick(item)
                  }
                />
              )
            )}
          </AnimatePresence>
        </motion.div>
      )}


      {/* ====================================
          VIEW MORE
      ===================================== */}

      {items.length > 6 && (
        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              setShowAll(
                (current) => !current
              )
            }
            aria-expanded={showAll}
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-coffee-md
              bg-coffee
              px-6
              py-3.5
              text-xs
              font-semibold
              uppercase
              tracking-[0.12em]
              text-coffee-white
              shadow-coffee-soft
              transition-all
              duration-300

              hover:bg-coffee-dark
              hover:shadow-coffee-medium

              focus:outline-none
              focus:ring-2
              focus:ring-copper

              sm:px-7
              sm:py-4
            "
          >
            <span>
              {showAll
                ? `Show Less ${category.name}`
                : `View More ${category.name}`}
            </span>

            <span
              aria-hidden="true"
              className="
                flex
                h-6
                w-6
                items-center
                justify-center
                rounded-full
                bg-white/10
                transition-colors
                duration-300

                group-hover:bg-warm-gold
              "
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


// =====================================================
// MENU ITEM
// =====================================================

const MenuItem = ({
  item,
  index,
  onClick,
}) => {
  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: 15,
      }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
      }}
      onClick={onClick}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.name}`}
      className="
        group
        cursor-pointer

        focus:outline-none
        focus:ring-2
        focus:ring-copper
        focus:ring-offset-2
      "
    >

      {/* IMAGE */}

      <div
        className="
          relative
          aspect-[4/3]
          overflow-hidden
          rounded-coffee-lg
          bg-coffee-surface
        "
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            width="800"
            height="600"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out

              group-hover:scale-105
            "
          />
        ) : (
          <div
            className="
              flex
              h-full
              items-center
              justify-center
              text-xs
              text-coffee-muted
            "
          >
            No image available
          </div>
        )}


        {/* Overlay */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            bg-black/0
            transition-colors
            duration-500

            group-hover:bg-black/10
          "
        />


        {/* Price */}

        <div
          className="
            absolute
            right-3
            top-3
            rounded-full
            bg-coffee-white/95
            px-3
            py-1.5
            text-xs
            font-semibold
            text-coffee-dark
            shadow-coffee-soft
          "
        >
          {item.price} ETB
        </div>


        {/* View details */}

        <div
          aria-hidden="true"
          className="
            absolute
            bottom-3
            left-3
            flex
            translate-y-2
            items-center
            gap-2
            rounded-full
            bg-coffee/90
            px-3
            py-2
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.12em]
            text-white
            opacity-0
            backdrop-blur-sm
            transition-all
            duration-300

            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          View details
        </div>
      </div>


      {/* CONTENT */}

      <div className="mt-4">

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >
          <h4
            className="
              font-display
              text-xl
              leading-tight
              text-coffee-dark

              sm:text-2xl
            "
          >
            {item.name}
          </h4>

          <span
            aria-hidden="true"
            className="
              mt-1
              shrink-0
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.15em]
              text-copper
              opacity-0
              transition-opacity
              duration-300

              group-hover:opacity-100
            "
          >
            View
          </span>
        </div>

        <p
          className="
            mt-2
            line-clamp-2
            text-sm
            leading-6
            text-coffee-muted
          "
        >
          {item.description}
        </p>
      </div>
    </motion.article>
  );
};


// =====================================================
// PROPTYPES
// =====================================================

MenuCategorySection.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    description:
      PropTypes.string.isRequired,
  }).isRequired,

  index: PropTypes.number.isRequired,

  menuItems: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,

  onItemClick:
    PropTypes.func.isRequired,
};


MenuItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.object,
    ]).isRequired,

    name: PropTypes.string.isRequired,

    category:
      PropTypes.string.isRequired,

    price: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,

    image:
      PropTypes.string,

    description:
      PropTypes.string.isRequired,

    isAvailable:
      PropTypes.bool,
  }).isRequired,

  index:
    PropTypes.number.isRequired,

  onClick:
    PropTypes.func.isRequired,
};

export default MenuCategories;