import api from "./api";


// ========================================
// GET ALL MENU ITEMS
// PUBLIC
// ========================================

export const getMenuItems = async (
  category = ""
) => {
  const endpoint = category
    ? `/menu?category=${encodeURIComponent(
        category
      )}`
    : "/menu";

  return api(endpoint);
};


// ========================================
// GET SINGLE MENU ITEM
// PUBLIC
// ========================================

export const getMenuItem = async (id) => {
  return api(`/menu/${id}`);
};


// ========================================
// CREATE MENU ITEM
// ADMIN
// ========================================

export const createMenuItem = async ({
  name,
  category,
  price,
  description,
  ingredients,
  isAvailable,
  imageFile,
}) => {
  const formData = new FormData();

  formData.append("name", name);
  formData.append("category", category);
  formData.append("price", price);
  formData.append(
    "description",
    description || ""
  );

  formData.append(
    "ingredients",
    JSON.stringify(ingredients || [])
  );

  formData.append(
    "isAvailable",
    isAvailable
  );

  if (imageFile) {
    formData.append("image", imageFile);
  }

  return api("/menu", {
    method: "POST",
    body: formData,
  });
};


// ========================================
// UPDATE MENU ITEM
// ADMIN
// ========================================

export const updateMenuItem = async (
  id,
  {
    name,
    category,
    price,
    description,
    ingredients,
    isAvailable,
    imageFile,
  }
) => {
  const formData = new FormData();

  formData.append("name", name);
  formData.append("category", category);
  formData.append("price", price);
  formData.append(
    "description",
    description || ""
  );

  formData.append(
    "ingredients",
    JSON.stringify(ingredients || [])
  );

  formData.append(
    "isAvailable",
    isAvailable
  );

  if (imageFile) {
    formData.append("image", imageFile);
  }

  return api(`/menu/${id}`, {
    method: "PUT",
    body: formData,
  });
};


// ========================================
// DELETE MENU ITEM
// ADMIN
// ========================================

export const deleteMenuItem = async (id) => {
  return api(`/menu/${id}`, {
    method: "DELETE",
  });
};