import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { HiPhoto, HiXMark } from "react-icons/hi2";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  description: "",
  ingredients: "",
  image: "",
  imageFile: null,
  isAvailable: true,
};

const MenuFormModal = ({
  isOpen,
  item,
  onClose,
  onSave,
  isSaving = false,
}) => {
  const { t } = useTranslation();

  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const objectUrlRef = useRef(null);
  const isEditing = Boolean(item);

  const cleanupObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    cleanupObjectUrl();

    if (item) {
      setForm({
        name: item.name || "",
        category: item.category || "",
        price:
          item.price !== undefined && item.price !== null
            ? item.price
            : "",
        description: item.description || "",
        ingredients: Array.isArray(item.ingredients)
          ? item.ingredients.join(", ")
          : item.ingredients || "",
        image: item.image || "",
        imageFile: null,
        isAvailable:
          item.isAvailable ?? item.available ?? true,
      });

      setPreview(item.image || "");
    } else {
      setForm(emptyForm);
      setPreview("");
    }

    setError("");
  }, [isOpen, item]);

  useEffect(() => {
    return () => {
      cleanupObjectUrl();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen && !isSaving) {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isSaving]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleAvailabilityChange = (event) => {
    setForm((current) => ({
      ...current,
      isAvailable: event.target.checked,
    }));

    setError("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(t("menuFormModal.errors.invalidImageType"));
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(t("menuFormModal.errors.imageTooLarge"));
      event.target.value = "";
      return;
    }

    cleanupObjectUrl();

    const objectUrl = URL.createObjectURL(file);

    objectUrlRef.current = objectUrl;

    setForm((current) => ({
      ...current,
      imageFile: file,
    }));

    setPreview(objectUrl);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSaving) return;

    const name = form.name.trim();
    const category = form.category.trim().toLowerCase();
    const description = form.description.trim();
    const price = Number(form.price);

    if (!name) {
      setError(t("menuFormModal.errors.nameRequired"));
      return;
    }

    if (!category) {
      setError(t("menuFormModal.errors.categoryRequired"));
      return;
    }

    if (
      form.price === "" ||
      Number.isNaN(price) ||
      price < 0
    ) {
      setError(t("menuFormModal.errors.validPrice"));
      return;
    }

    if (!description) {
      setError(t("menuFormModal.errors.descriptionRequired"));
      return;
    }

    const ingredients = form.ingredients
      .split(",")
      .map((ingredient) => ingredient.trim())
      .filter(Boolean);

    const menuItem = {
      ...(item || {}),
      name,
      category,
      price,
      description,
      ingredients,
      image: item?.image || form.image || "",
      imageFile: form.imageFile,
      isAvailable: form.isAvailable,
    };

    onSave(menuItem);
  };

  const handleClose = () => {
    if (isSaving) return;

    cleanupObjectUrl();

    setForm(emptyForm);
    setPreview("");
    setError("");

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-coffee-dark/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
              {t("menuFormModal.menuManagement")}
            </p>

            <h2
              id="menu-modal-title"
              className="mt-1 font-display text-2xl text-coffee-dark"
            >
              {isEditing
                ? t("menuFormModal.editMenuItem")
                : t("menuFormModal.addMenuItem")}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSaving}
            aria-label={t("menuFormModal.closeForm")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HiXMark aria-hidden="true" className="text-xl" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[80vh] overflow-y-auto p-5 sm:p-6"
        >
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-600"
            >
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="menu-name"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.itemName")}
              </label>

              <input
                id="menu-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder={t("menuFormModal.itemNamePlaceholder")}
                disabled={isSaving}
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none transition placeholder:text-coffee-muted/50 focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
                required
              />
            </div>

            <div>
              <label
                htmlFor="menu-category"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.category")}
              </label>

              <input
                id="menu-category"
                name="category"
                type="text"
                value={form.category}
                onChange={handleChange}
                placeholder={t("menuFormModal.categoryPlaceholder")}
                autoComplete="off"
                disabled={isSaving}
                maxLength={50}
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none transition placeholder:text-coffee-muted/50 focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
                required
              />

              <p className="mt-2 text-[10px] leading-5 text-coffee-muted">
                {t("menuFormModal.categoryHelp")}
              </p>
            </div>

            <div>
              <label
                htmlFor="menu-price"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.price")}
              </label>

              <input
                id="menu-price"
                name="price"
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={handleChange}
                placeholder={t("menuFormModal.pricePlaceholder")}
                disabled={isSaving}
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-image"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.foodImage")}
              </label>

              <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-coffee-surface">
                  {preview ? (
                    <img
                      src={preview}
                      alt={
                        form.name ||
                        t("menuFormModal.menuPreview")
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-coffee-muted">
                      <HiPhoto
                        aria-hidden="true"
                        className="text-3xl"
                      />

                      <span className="mt-2 text-[10px]">
                        {t("menuFormModal.noImage")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-center">
                  <input
                    id="menu-image"
                    name="image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleImageChange}
                    disabled={isSaving}
                    className="block w-full cursor-pointer rounded-xl border border-coffee-dark/10 bg-coffee-surface text-xs text-coffee-muted file:mr-4 file:cursor-pointer file:border-0 file:bg-ethiopian-green file:px-4 file:py-3 file:text-xs file:font-semibold file:text-white hover:file:bg-coffee-dark"
                  />

                  <p className="mt-3 text-[10px] leading-5 text-coffee-muted">
                    {t("menuFormModal.imageHelp")}
                  </p>

                  {isEditing && (
                    <p className="mt-1 text-[10px] leading-5 text-coffee-muted">
                      {t("menuFormModal.replaceImageHelp")}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-description"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.description")}
              </label>

              <textarea
                id="menu-description"
                name="description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                placeholder={t(
                  "menuFormModal.descriptionPlaceholder"
                )}
                maxLength={1000}
                disabled={isSaving}
                className="w-full resize-none rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm leading-6 text-coffee-dark outline-none focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
                required
              />

              <p className="mt-1 text-right text-[9px] text-coffee-muted/60">
                {form.description.length}/1000
              </p>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-ingredients"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                {t("menuFormModal.ingredients")}
              </label>

              <input
                id="menu-ingredients"
                name="ingredients"
                type="text"
                value={form.ingredients}
                onChange={handleChange}
                placeholder={t(
                  "menuFormModal.ingredientsPlaceholder"
                )}
                disabled={isSaving}
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
              />

              <p className="mt-2 text-[10px] text-coffee-muted">
                {t("menuFormModal.ingredientsHelp")}
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-4">
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={handleAvailabilityChange}
                  disabled={isSaving}
                  className="h-4 w-4 accent-[#2F6B3C]"
                />

                <span>
                  <span className="block text-sm font-semibold text-coffee-dark">
                    {t("menuFormModal.availableOnMenu")}
                  </span>

                  <span className="mt-0.5 block text-[10px] leading-5 text-coffee-muted">
                    {t("menuFormModal.availabilityHelp")}
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-coffee-dark/10 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSaving}
              className="rounded-xl border border-coffee-dark/10 px-5 py-3 text-sm font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("menuFormModal.cancel")}
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-ethiopian-green px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              {isSaving ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                  {isEditing
                    ? t("menuFormModal.saving")
                    : t("menuFormModal.adding")}
                </>
              ) : (
                <>
                  {isEditing
                    ? t("menuFormModal.saveChanges")
                    : t("menuFormModal.addItem")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

MenuFormModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  item: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  isSaving: PropTypes.bool,
};

export default MenuFormModal;