import api from "./api";


// ========================================
// LOGIN
// ========================================

export const loginAdmin = async (
  username,
  password
) => {
  return api("/auth/login", {
    method: "POST",
    body: {
      username,
      password,
    },
  });
};


// ========================================
// CURRENT ADMIN
// ========================================

export const getCurrentAdmin = async () => {
  return api("/auth/me");
};


// ========================================
// LOGOUT
// ========================================

export const logoutAdmin = async () => {
  return api("/auth/logout", {
    method: "POST",
  });
};