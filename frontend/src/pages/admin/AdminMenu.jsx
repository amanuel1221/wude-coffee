import { useMemo, useState } from "react";
import {
  HiPlus,
  HiPencilSquare,
  HiTrash,
  HiMagnifyingGlass,
  HiCheckCircle,
  HiXCircle,
} from "react-icons/hi2";

import MenuFormModal from "../../components/admin/MenuFormModal";
import DeleteConfirmModal from "../../components/admin/DeleteConfirmModal";

// Use your existing full 48-item menu data.
// Change this path if your menuData file is somewhere else.
import menuData from "../../data/menuData";

const categories = [
  "all",
  "drinks",
  "specials",
  "breakfast",
  "sauce",
];

const AdminMenu = () => {
  const [menuItems, setMenuItems] = useState(menuData);

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] = useState("");

  const [isFormOpen, setIsFormOpen] =
    useState(false);

  const [editingItem, setEditingItem] =
    useState(null);

  const [deletingItem, setDeletingItem] =
    useState(null);


  // ========================================
  // FILTER
  // ========================================

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "all" ||
        item.category === activeCategory;

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description
          ?.toLowerCase()
          .includes(query);

      return (
        matchesCategory &&
        matchesSearch
      );
    });
  }, [
    menuItems,
    activeCategory,
    search,
  ]);


  // ========================================
  // COUNTS
  // ========================================

  const availableCount =
    menuItems.filter(
      (item) =>
        item.isAvailable ??
        item.available ??
        true
    ).length;

  const unavailableCount =
    menuItems.length -
    availableCount;


  // ========================================
  // OPEN ADD
  // ========================================

  const handleAdd = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };


  // ========================================
  // OPEN EDIT
  // ========================================

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };


  // ========================================
  // SAVE
  // ========================================

  const handleSave = (item) => {
    const exists = menuItems.some(
      (current) =>
        current.id === item.id
    );

    if (exists) {
      setMenuItems((current) =>
        current.map((menuItem) =>
          menuItem.id === item.id
            ? {
                ...menuItem,
                ...item,
                // Local preview only.
                // Later backend will replace this
                // with Cloudinary URL.
                image: item.image,
                isAvailable:
                  item.isAvailable,
              }
            : menuItem
        )
      );
    } else {
      setMenuItems((current) => [
        item,
        ...current,
      ]);
    }

    setIsFormOpen(false);
    setEditingItem(null);
  };


  // ========================================
  // DELETE
  // ========================================

  const handleDelete = () => {
    if (!deletingItem) {
      return;
    }

    setMenuItems((current) =>
      current.filter(
        (item) =>
          item.id !== deletingItem.id
      )
    );

    setDeletingItem(null);
  };


  // ========================================
  // TOGGLE AVAILABILITY
  // ========================================

  const toggleAvailability = (id) => {
    setMenuItems((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }

        const currentStatus =
          item.isAvailable ??
          item.available ??
          true;

        return {
          ...item,
          isAvailable: !currentStatus,
        };
      })
    );
  };


  return (
    <div className="space-y-7">

      {/* ========================================
          HEADER
      ======================================== */}

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
            Menu Management
          </p>

          <h1 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
            Your Menu
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-coffee-muted">
            Manage every drink, breakfast, special, and sauce
            served at Wude Coffee.
          </p>
        </div>


        <button
          type="button"
          onClick={handleAdd}
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-ethiopian-green
            px-5
            py-3.5
            text-sm
            font-semibold
            text-white
            shadow-sm
            transition-all
            duration-300

            hover:bg-coffee-dark
            hover:shadow-md
          "
        >
          <HiPlus className="text-lg" />

          <span>
            Add Menu Item
          </span>
        </button>
      </div>


      {/* ========================================
          OVERVIEW STATS
      ======================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            Total Items
          </p>

          <p className="mt-2 font-display text-3xl text-coffee-dark">
            {menuItems.length}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            Across all categories
          </p>
        </div>


        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            Available
          </p>

          <p className="mt-2 font-display text-3xl text-ethiopian-green">
            {availableCount}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            Currently on the menu
          </p>
        </div>


        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            Unavailable
          </p>

          <p className="mt-2 font-display text-3xl text-red-500">
            {unavailableCount}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            Temporarily hidden
          </p>
        </div>

      </div>


      {/* ========================================
          SEARCH + FILTER
      ======================================== */}

      <div className="rounded-2xl border border-coffee-dark/10 bg-white p-4 sm:p-5">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          {/* Search */}

          <div className="relative w-full lg:max-w-sm">
            <HiMagnifyingGlass
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-coffee-muted
              "
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search menu items..."
              className="
                w-full
                rounded-xl
                border
                border-coffee-dark/10
                bg-coffee-surface
                py-3
                pl-11
                pr-4
                text-sm
                text-coffee-dark
                outline-none

                focus:border-ethiopian-green
              "
            />
          </div>


          {/* Categories */}

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setActiveCategory(category)
                }
                className={`
                  shrink-0
                  rounded-full
                  px-4
                  py-2.5
                  text-xs
                  font-semibold
                  capitalize
                  transition-all
                  duration-200

                  ${
                    activeCategory === category
                      ? "bg-coffee-dark text-white"
                      : "bg-coffee-surface text-coffee-muted hover:bg-coffee-dark/5 hover:text-coffee-dark"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>

        </div>
      </div>


      {/* ========================================
          RESULT COUNT
      ======================================== */}

      <div className="flex items-center justify-between">
        <p className="text-xs text-coffee-muted">
          Showing{" "}
          <span className="font-semibold text-coffee-dark">
            {filteredItems.length}
          </span>{" "}
          {filteredItems.length === 1
            ? "item"
            : "items"}
        </p>
      </div>


      {/* ========================================
          MENU GRID
      ======================================== */}

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-coffee-dark/10 bg-white px-5 py-16 text-center">
          <p className="font-display text-2xl text-coffee-dark">
            No items found.
          </p>

          <p className="mt-2 text-sm text-coffee-muted">
            Try another search or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("all");
            }}
            className="mt-5 text-xs font-semibold text-ethiopian-green hover:text-coffee-dark"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const isAvailable =
              item.isAvailable ??
              item.available ??
              true;

            return (
              <article
                key={item.id}
                className="
                  group
                  overflow-hidden
                  rounded-2xl
                  border
                  border-coffee-dark/10
                  bg-white
                  shadow-[0_4px_20px_rgba(36,26,21,0.04)]
                  transition-all
                  duration-300

                  hover:-translate-y-1
                  hover:shadow-[0_12px_35px_rgba(36,26,21,0.08)]
                "
              >

                {/* Image */}

                <div className="relative aspect-[4/3] overflow-hidden bg-coffee-surface">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700

                        group-hover:scale-105
                      "
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-coffee-muted">
                      No image
                    </div>
                  )}


                  {/* Category */}

                  <span
                    className="
                      absolute
                      left-3
                      top-3
                      rounded-full
                      bg-white/90
                      px-3
                      py-1.5
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-wider
                      text-coffee-dark
                      backdrop-blur-sm
                    "
                  >
                    {item.category}
                  </span>


                  {/* Availability */}

                  <button
                    type="button"
                    onClick={() =>
                      toggleAvailability(
                        item.id
                      )
                    }
                    className={`
                      absolute
                      right-3
                      top-3
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      px-3
                      py-1.5
                      text-[9px]
                      font-bold
                      backdrop-blur-sm
                      transition-all

                      ${
                        isAvailable
                          ? "bg-white/90 text-ethiopian-green"
                          : "bg-red-50/95 text-red-600"
                      }
                    `}
                  >
                    {isAvailable ? (
                      <HiCheckCircle />
                    ) : (
                      <HiXCircle />
                    )}

                    {isAvailable
                      ? "Available"
                      : "Unavailable"}
                  </button>

                </div>


                {/* Content */}

                <div className="p-5">

                  <div className="flex items-start justify-between gap-3">

                    <h2 className="font-display text-xl leading-tight text-coffee-dark">
                      {item.name}
                    </h2>

                    <span className="shrink-0 text-sm font-bold text-ethiopian-green">
                      {item.price} ETB
                    </span>

                  </div>


                  {/* Description */}

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-coffee-muted">
                    {item.description}
                  </p>


                  {/* Ingredients */}

                  {Array.isArray(item.ingredients) &&
                    item.ingredients.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.ingredients
                          .slice(0, 4)
                          .map((ingredient) => (
                            <span
                              key={ingredient}
                              className="rounded-full bg-coffee-surface px-2.5 py-1 text-[9px] text-coffee-muted"
                            >
                              {ingredient}
                            </span>
                          ))}

                        {item.ingredients.length > 4 && (
                          <span className="rounded-full bg-coffee-surface px-2.5 py-1 text-[9px] text-coffee-muted">
                            +
                            {item.ingredients.length -
                              4}
                          </span>
                        )}
                      </div>
                    )}


                  {/* Actions */}

                  <div className="mt-5 flex gap-2 border-t border-coffee-dark/10 pt-4">

                    <button
                      type="button"
                      onClick={() =>
                        handleEdit(item)
                      }
                      className="
                        flex
                        flex-1
                        items-center
                        justify-center
                        gap-2
                        rounded-lg
                        bg-coffee-surface
                        px-3
                        py-2.5
                        text-xs
                        font-semibold
                        text-coffee-dark
                        transition-colors

                        hover:bg-coffee-dark
                        hover:text-white
                      "
                    >
                      <HiPencilSquare />

                      Edit
                    </button>


                    <button
                      type="button"
                      onClick={() =>
                        setDeletingItem(item)
                      }
                      aria-label={`Delete ${item.name}`}
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-lg
                        text-red-500
                        transition-colors

                        hover:bg-red-50
                      "
                    >
                      <HiTrash />
                    </button>

                  </div>

                </div>

              </article>
            );
          })}
        </div>
      )}


      {/* ========================================
          FORM MODAL
      ======================================== */}

      <MenuFormModal
        isOpen={isFormOpen}
        item={editingItem}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
      />


      {/* ========================================
          DELETE MODAL
      ======================================== */}

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
      />

    </div>
  );
};

export default AdminMenu;