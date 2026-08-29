import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
  HiPhoto,
  HiXMark,
} from "react-icons/hi2";

const categories = [
  "drinks",
  "specials",
  "breakfast",
  "sauce",
];

const emptyForm = {
  name: "",
  category: "drinks",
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
}) => {
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const isEditing = Boolean(item);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (item) {
      setForm({
        name: item.name || "",
        category: item.category || "drinks",
        price: item.price ?? "",
        description: item.description || "",
        ingredients: Array.isArray(item.ingredients)
          ? item.ingredients.join(", ")
          : "",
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
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  if (!isOpen) {
    return null;
  }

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
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please select a JPG, PNG, WEBP, or AVIF image."
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      return;
    }

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    const objectUrl = URL.createObjectURL(file);

    setForm((current) => ({
      ...current,
      imageFile: file,
    }));

    setPreview(objectUrl);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = form.name.trim();
    const price = Number(form.price);

    if (!name) {
      setError("Menu item name is required.");
      return;
    }

    if (!form.price || Number.isNaN(price) || price < 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (!form.description.trim()) {
      setError("Description is required.");
      return;
    }

    const ingredients = form.ingredients
      .split(",")
      .map((ingredient) => ingredient.trim())
      .filter(Boolean);

    const menuItem = {
      ...(item || {}),
      id: item?.id || `menu-${Date.now()}`,
      category: form.category,
      name,
      price,
      description: form.description.trim(),
      ingredients,
      image: preview || form.image || "",
      imageFile: form.imageFile,
      isAvailable: form.isAvailable,
    };

    onSave(menuItem);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4 backdrop-blur-sm sm:p-6">
      <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b border-coffee-dark/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
              Menu Management
            </p>

            <h2 className="mt-1 font-display text-2xl text-coffee-dark">
              {isEditing
                ? "Edit Menu Item"
                : "Add Menu Item"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu form"
            className="flex h-10 w-10 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark focus:outline-none"
          >
            <HiXMark className="text-xl" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[80vh] overflow-y-auto p-5 sm:p-6"
        >
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-600">
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-name"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Item Name
              </label>

              <input
                id="menu-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Ethiopian Macchiato"
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none transition focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10"
                required
              />
            </div>

            <div>
              <label
                htmlFor="menu-category"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Category
              </label>

              <select
                id="menu-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm capitalize text-coffee-dark outline-none transition focus:border-ethiopian-green"
              >
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="menu-price"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Price · ETB
              </label>

              <input
                id="menu-price"
                name="price"
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={handleChange}
                placeholder="120"
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none transition focus:border-ethiopian-green"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-image"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Food Image
              </label>

              <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
                {/* Preview */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-coffee-surface">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Menu preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-coffee-muted">
                      <HiPhoto className="text-3xl" />

                      <span className="mt-2 text-[10px]">
                        No image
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
                    className="block w-full cursor-pointer rounded-xl border border-coffee-dark/10 bg-coffee-surface text-xs text-coffee-muted file:mr-4 file:cursor-pointer file:border-0 file:bg-ethiopian-green file:px-4 file:py-3 file:text-xs file:font-semibold file:text-white hover:file:bg-coffee-dark"
                  />

                  <p className="mt-3 text-[10px] leading-5 text-coffee-muted">
                    JPG, PNG, WEBP, or AVIF · Maximum 5MB.
                  </p>

                  {isEditing && (
                    <p className="mt-1 text-[10px] leading-5 text-coffee-muted">
                      Select a new image only when you want to replace
                      the current one.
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
                Description
              </label>

              <textarea
                id="menu-description"
                name="description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the food or drink..."
                className="w-full resize-none rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm leading-6 text-coffee-dark outline-none transition focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="menu-ingredients"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Ingredients
              </label>

              <input
                id="menu-ingredients"
                name="ingredients"
                type="text"
                value={form.ingredients}
                onChange={handleChange}
                placeholder="Ethiopian coffee, steamed milk, milk foam"
                className="w-full rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-3.5 text-sm text-coffee-dark outline-none transition focus:border-ethiopian-green"
              />

              <p className="mt-2 text-[10px] text-coffee-muted">
                Separate ingredients with commas.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-coffee-dark/10 bg-coffee-surface px-4 py-4">
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={handleAvailabilityChange}
                  className="h-4 w-4 accent-[#2F6B3C]"
                />

                <span>
                  <span className="block text-sm font-semibold text-coffee-dark">
                    Available on menu
                  </span>

                  <span className="mt-0.5 block text-[10px] text-coffee-muted">
                    Turn this off when the item is temporarily unavailable.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-coffee-dark/10 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-coffee-dark/10 px-5 py-3 text-sm font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-ethiopian-green px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-coffee-dark hover:shadow-md"
            >
              {isEditing
                ? "Save Changes"
                : "Add Menu Item"}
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
};

export default MenuFormModal;