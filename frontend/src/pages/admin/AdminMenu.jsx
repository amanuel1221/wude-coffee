import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  HiPlus,
  HiPencilSquare,
  HiTrash,
  HiMagnifyingGlass,
  HiCheckCircle,
  HiXCircle,
  HiFunnel,
  HiArrowPath,
  HiExclamationTriangle,
} from "react-icons/hi2";

import MenuFormModal from "../../components/admin/MenuFormModal";
import DeleteConfirmModal from "../../components/admin/DeleteConfirmModal";

import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../../api/menu";

const categories = ["all", "drinks", "specials", "breakfast", "sauce"];

const AdminMenu = () => {
  const { t } = useTranslation();

  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionItemId, setActionItemId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadMenu = async () => {
    try {
      setError("");
      const data = await getMenuItems();
      setMenuItems(data.menuItems || []);
    } catch (err) {
      console.error("Failed to load menu:", err);
      setError(err.message || t("adminMenu.loadError"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;

      const matchesSearch =
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.ingredients?.some((ingredient) =>
          ingredient.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    });
  }, [menuItems, activeCategory, search]);

  const availableCount = useMemo(
    () => menuItems.filter((item) => item.isAvailable ?? true).length,
    [menuItems]
  );

  const unavailableCount = menuItems.length - availableCount;

  const handleAdd = () => {
    setEditingItem(null);
    setError("");
    setSuccess("");
    setIsFormOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setError("");
    setSuccess("");
    setIsFormOpen(true);
  };

  const handleSave = async (item) => {
    try {
      setIsSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        name: item.name,
        category: item.category,
        price: item.price,
        description: item.description,
        ingredients: item.ingredients || [],
        isAvailable: item.isAvailable,
        imageFile: item.imageFile || null,
      };

      if (!editingItem) {
        const response = await createMenuItem(payload);

        if (response.menuItem) {
          setMenuItems((current) => [response.menuItem, ...current]);
        }

        setSuccess(
          t("adminMenu.addedSuccess", {
            name: item.name,
          })
        );
      } else {
        const response = await updateMenuItem(editingItem._id, payload);

        if (response.menuItem) {
          setMenuItems((current) =>
            current.map((menuItem) =>
              menuItem._id === editingItem._id ? response.menuItem : menuItem
            )
          );
        }

        setSuccess(
          t("adminMenu.updatedSuccess", {
            name: item.name,
          })
        );
      }

      setIsFormOpen(false);
      setEditingItem(null);
    } catch (err) {
      console.error("Failed to save menu item:", err);
      setError(err.message || t("adminMenu.saveError"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingItem?._id) return;

    try {
      setIsDeleting(true);
      setActionItemId(deletingItem._id);
      setError("");
      setSuccess("");

      await deleteMenuItem(deletingItem._id);

      setMenuItems((current) =>
        current.filter((item) => item._id !== deletingItem._id)
      );

      setSuccess(
        t("adminMenu.deletedSuccess", {
          name: deletingItem.name,
        })
      );

      setDeletingItem(null);
    } catch (err) {
      console.error("Failed to delete menu item:", err);
      setError(err.message || t("adminMenu.deleteError"));
    } finally {
      setIsDeleting(false);
      setActionItemId(null);
    }
  };

  const toggleAvailability = async (item) => {
    if (!item?._id) return;

    const currentStatus = item.isAvailable ?? true;
    const newStatus = !currentStatus;

    setMenuItems((current) =>
      current.map((menuItem) =>
        menuItem._id === item._id
          ? { ...menuItem, isAvailable: newStatus }
          : menuItem
      )
    );

    try {
      setActionItemId(item._id);
      setError("");
      setSuccess("");

      const response = await updateMenuItem(item._id, {
        name: item.name,
        category: item.category,
        price: item.price,
        description: item.description,
        ingredients: item.ingredients || [],
        isAvailable: newStatus,
        imageFile: null,
      });

      if (response.menuItem) {
        setMenuItems((current) =>
          current.map((menuItem) =>
            menuItem._id === item._id ? response.menuItem : menuItem
          )
        );
      }

      setSuccess(
        newStatus
          ? t("adminMenu.nowAvailable", {
              name: item.name,
            })
          : t("adminMenu.nowUnavailable", {
              name: item.name,
            })
      );
    } catch (err) {
      console.error("Failed to update availability:", err);

      setMenuItems((current) =>
        current.map((menuItem) =>
          menuItem._id === item._id
            ? { ...menuItem, isAvailable: currentStatus }
            : menuItem
        )
      );

      setError(err.message || t("adminMenu.availabilityError"));
    } finally {
      setActionItemId(null);
    }
  };

  const handleCloseForm = () => {
    if (isSaving) return;

    setIsFormOpen(false);
    setEditingItem(null);
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    await loadMenu();
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-coffee-dark/15 border-t-ethiopian-green" />
          <p className="text-xs font-medium text-coffee-muted">
            {t("adminMenu.fetching")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
            {t("adminMenu.eyebrow")}
          </p>

          <h1 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
            {t("adminMenu.title")}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-coffee-muted">
            {t("adminMenu.description")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            aria-label={t("adminMenu.refresh")}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-coffee-dark/10 bg-white text-coffee-muted transition-all hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            <HiArrowPath className="text-lg" />
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-ethiopian-green px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            <HiPlus className="text-lg" />
            <span>{t("adminMenu.addMenuItem")}</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-600"
        >
          <HiExclamationTriangle className="shrink-0 text-base text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-3 rounded-xl border border-ethiopian-green/20 bg-ethiopian-green/5 px-4 py-3 text-xs font-medium text-ethiopian-green"
        >
          <HiCheckCircle className="shrink-0 text-base text-ethiopian-green" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            {t("adminMenu.totalItems")}
          </p>

          <p className="mt-2 font-display text-3xl text-coffee-dark">
            {menuItems.length}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            {t("adminMenu.acrossCategories")}
          </p>
        </div>

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            {t("adminMenu.available")}
          </p>

          <p className="mt-2 font-display text-3xl text-ethiopian-green">
            {availableCount}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            {t("adminMenu.currentlyActive")}
          </p>
        </div>

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
            {t("adminMenu.unavailable")}
          </p>

          <p className="mt-2 font-display text-3xl text-red-500">
            {unavailableCount}
          </p>

          <p className="mt-1 text-xs text-coffee-muted">
            {t("adminMenu.temporarilyUnlisted")}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-coffee-dark/10 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <HiMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-coffee-muted" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("adminMenu.searchPlaceholder")}
              className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface py-3 pl-11 pr-4 text-sm text-coffee-dark outline-none transition-colors placeholder:text-coffee-muted focus:border-ethiopian-green"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <HiFunnel className="mr-1 shrink-0 text-sm text-coffee-muted" />

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-coffee-dark text-white shadow-sm"
                    : "bg-coffee-surface text-coffee-muted hover:text-coffee-dark"
                }`}
              >
                {t(`adminMenu.categories.${category}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-coffee-muted">
          {t("adminMenu.showing")}{" "}
          <span className="font-semibold text-coffee-dark">
            {filteredItems.length}
          </span>{" "}
          {filteredItems.length === 1
            ? t("adminMenu.item")
            : t("adminMenu.items")}
        </p>

        {(search || activeCategory !== "all") && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-ethiopian-green transition-colors hover:text-coffee-dark"
          >
            {t("adminMenu.clearFilters")}
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-coffee-dark/10 bg-white px-5 py-20 text-center">
          <HiMagnifyingGlass className="mx-auto text-4xl text-coffee-muted/30" />

          <h2 className="mt-5 font-display text-2xl text-coffee-dark">
            {t("adminMenu.noItemsFound")}
          </h2>

          <p className="mt-2 text-sm text-coffee-muted">
            {t("adminMenu.adjustSearch")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const isAvailable = item.isAvailable ?? true;
            const isActionLoading = actionItemId === item._id;

            return (
              <article
                key={item._id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-coffee-dark/10 bg-white shadow-[0_4px_20px_rgba(36,26,21,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(36,26,21,0.08)]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-coffee-surface">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs font-medium text-coffee-muted">
                        {t("adminMenu.noImageAvailable")}
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-coffee-dark backdrop-blur-sm shadow-sm">
                      {item.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleAvailability(item)}
                      disabled={isActionLoading}
                      aria-label={t(
                        isAvailable
                          ? "adminMenu.markUnavailable"
                          : "adminMenu.markAvailable",
                        {
                          name: item.name,
                        }
                      )}
                      className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9px] font-bold backdrop-blur-sm shadow-sm transition-opacity ${
                        isAvailable
                          ? "bg-white/90 text-ethiopian-green hover:bg-white"
                          : "bg-red-50/95 text-red-600 hover:bg-red-100"
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      {isActionLoading ? (
                        <span className="h-3 w-3 animate-spin rounded-full border border-current/30 border-t-current" />
                      ) : isAvailable ? (
                        <HiCheckCircle className="text-sm" />
                      ) : (
                        <HiXCircle className="text-sm" />
                      )}

                      <span>
                        {isAvailable
                          ? t("adminMenu.available")
                          : t("adminMenu.unavailable")}
                      </span>
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="min-w-0 font-display text-xl leading-tight text-coffee-dark">
                        {item.name}
                      </h2>

                      <span className="shrink-0 text-sm font-bold text-ethiopian-green">
                        {item.price} ETB
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-coffee-muted">
                      {item.description}
                    </p>

                    {Array.isArray(item.ingredients) &&
                      item.ingredients.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.ingredients.slice(0, 4).map((ingredient) => (
                            <span
                              key={ingredient}
                              className="rounded-full bg-coffee-surface px-2.5 py-1 text-[9px] font-medium text-coffee-muted"
                            >
                              {ingredient}
                            </span>
                          ))}

                          {item.ingredients.length > 4 && (
                            <span className="rounded-full bg-coffee-surface px-2.5 py-1 text-[9px] font-medium text-coffee-muted">
                              +{item.ingredients.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="flex gap-2 border-t border-coffee-dark/10 pt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      disabled={
                        isSaving || isDeleting || Boolean(actionItemId)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-coffee-surface px-3 py-2.5 text-xs font-semibold text-coffee-dark transition-colors hover:bg-coffee-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <HiPencilSquare className="text-sm" />
                      <span>{t("adminMenu.edit")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeletingItem(item)}
                      disabled={
                        isSaving || isDeleting || Boolean(actionItemId)
                      }
                      aria-label={t("adminMenu.delete", {
                        name: item.name,
                      })}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <HiTrash className="text-sm" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <MenuFormModal
        isOpen={isFormOpen}
        item={editingItem}
        onClose={handleCloseForm}
        onSave={handleSave}
        isSaving={isSaving}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        item={deletingItem}
        onClose={() => {
          if (!isDeleting) setDeletingItem(null);
        }}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default AdminMenu;