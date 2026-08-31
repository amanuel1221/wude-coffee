import api from "./api";


// ========================================
// CREATE MESSAGE
// PUBLIC
// ========================================

export const createMessage = async (messageData) => {
  return api("/messages", {
    method: "POST",
    body: messageData,
  });
};


// ========================================
// GET ALL MESSAGES
// ADMIN
// ========================================

export const getMessages = async () => {
  return api("/messages");
};
export const getUnreadMessageCount =
  async () => {
    return api(
      "/messages/unread-count"
    );
  };


// ========================================
// GET SINGLE MESSAGE
// ADMIN
// ========================================

export const getMessage = async (id) => {
  return api(`/messages/${id}`);
};


// ========================================
// MARK AS READ
// ========================================

export const markMessageAsRead = async (id) => {
  return api(`/messages/${id}/read`, {
    method: "PATCH",
  });
};


// ========================================
// MARK AS UNREAD
// ========================================

export const markMessageAsUnread = async (id) => {
  return api(`/messages/${id}/unread`, {
    method: "PATCH",
  });
};


// ========================================
// DELETE MESSAGE
// ========================================

export const deleteMessage = async (id) => {
  return api(`/messages/${id}`, {
    method: "DELETE",
  });
};