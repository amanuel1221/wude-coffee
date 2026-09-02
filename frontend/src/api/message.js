import api from "./api";

export const createMessage = async (messageData) => {
  return api("/messages", {
    method: "POST",
    body: messageData,
  });
};

export const getMessages = async () => {
  return api("/messages");
};
export const getUnreadMessageCount =
  async () => {
    return api(
      "/messages/unread-count"
    );
  };

export const getMessage = async (id) => {
  return api(`/messages/${id}`);
};

export const markMessageAsRead = async (id) => {
  return api(`/messages/${id}/read`, {
    method: "PATCH",
  });
};

export const markMessageAsUnread = async (id) => {
  return api(`/messages/${id}/unread`, {
    method: "PATCH",
  });
};

export const deleteMessage = async (id) => {
  return api(`/messages/${id}`, {
    method: "DELETE",
  });
};