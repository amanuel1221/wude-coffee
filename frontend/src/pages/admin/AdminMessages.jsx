import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  HiEnvelope,
  HiEnvelopeOpen,
  HiTrash,
  HiPhone,
  HiXMark,
  HiArrowPath,
} from "react-icons/hi2";

import {
  getMessages,
  markMessageAsRead,
  markMessageAsUnread,
  deleteMessage,
} from "../../api/message";

const AdminMessages = () => {
  const { t } = useTranslation();

  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const unreadCount = useMemo(() => {
    return messages.filter((message) => !message.isRead).length;
  }, [messages]);

  const loadMessages = async () => {
    try {
      setError("");
      setIsLoading(true);

      const data = await getMessages();
      setMessages(data.messages || []);
    } catch (err) {
      console.error("Failed to load messages:", err);
      setError(err.message || t("adminMessages.loadError"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleOpenMessage = async (message) => {
    setSelectedMessage(message);

    if (!message.isRead) {
      setMessages((prev) =>
        prev.map((item) =>
          item._id === message._id ? { ...item, isRead: true } : item
        )
      );

      try {
        setActionLoading(message._id);

        const data = await markMessageAsRead(message._id);
        const updatedMessage = data?.data;

        setSelectedMessage((curr) =>
          curr?._id === message._id
            ? updatedMessage || { ...message, isRead: true }
            : curr
        );
      } catch (err) {
        console.error("Failed to mark message as read:", err);

        setMessages((prev) =>
          prev.map((item) =>
            item._id === message._id ? { ...item, isRead: false } : item
          )
        );
      } finally {
        setActionLoading(null);
      }
    }
  };

  const handleToggleRead = async (message) => {
    const targetStatus = !message.isRead;

    setMessages((prev) =>
      prev.map((item) =>
        item._id === message._id ? { ...item, isRead: targetStatus } : item
      )
    );

    if (selectedMessage?._id === message._id) {
      setSelectedMessage((curr) =>
        curr ? { ...curr, isRead: targetStatus } : curr
      );
    }

    try {
      setActionLoading(message._id);

      if (message.isRead) {
        await markMessageAsUnread(message._id);
      } else {
        await markMessageAsRead(message._id);
      }
    } catch (err) {
      console.error("Failed to update message status:", err);

      setMessages((prev) =>
        prev.map((item) =>
          item._id === message._id
            ? { ...item, isRead: message.isRead }
            : item
        )
      );

      if (selectedMessage?._id === message._id) {
        setSelectedMessage((curr) =>
          curr ? { ...curr, isRead: message.isRead } : curr
        );
      }
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteMessage = async (message) => {
    const confirmed = window.confirm(
      t("adminMessages.deleteConfirmation", {
        name: message.name,
      })
    );

    if (!confirmed) return;

    setMessages((prev) => prev.filter((item) => item._id !== message._id));

    if (selectedMessage?._id === message._id) {
      setSelectedMessage(null);
    }

    try {
      setActionLoading(message._id);
      await deleteMessage(message._id);
    } catch (err) {
      console.error("Failed to delete message:", err);
      setError(err.message || t("adminMessages.deleteError"));
      loadMessages();
    } finally {
      setActionLoading(null);
    }
  };

  const handleCloseMessage = () => {
    setSelectedMessage(null);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-coffee-dark/15 border-t-ethiopian-green" />

          <p className="mt-4 text-xs text-coffee-muted">
            {t("adminMessages.loading")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
          {t("adminMessages.eyebrow")}
        </p>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl text-coffee-dark sm:text-4xl">
              {t("adminMessages.title")}
            </h1>

            <p className="mt-2 text-sm text-coffee-muted">
              {t("adminMessages.description")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-full bg-copper/10 px-4 py-2 text-xs font-semibold text-copper">
              {t("adminMessages.unread", {
                count: unreadCount,
              })}
            </div>

            <button
              type="button"
              onClick={loadMessages}
              aria-label={t("adminMessages.refresh")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-coffee-dark/10 bg-white text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark focus:outline-none"
            >
              <HiArrowPath className="text-base" />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label={t("adminMessages.closeMessage")}
            className="text-red-500"
          >
            <HiXMark />
          </button>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-coffee-dark/10 bg-white px-5 py-20 text-center">
          <HiEnvelope className="mx-auto text-5xl text-coffee-muted/30" />

          <h2 className="mt-5 font-display text-2xl text-coffee-dark">
            {t("adminMessages.noMessages")}
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-coffee-muted">
            {t("adminMessages.noMessagesDescription")}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-coffee-dark/10 bg-white shadow-[0_4px_20px_rgba(36,26,21,0.04)]">
          {messages.map((message) => {
            const isRead = Boolean(message.isRead);
            const isActionLoading = actionLoading === message._id;

            return (
              <article
                key={message._id}
                className={`border-b border-coffee-dark/10 p-5 transition-colors last:border-b-0 ${
                  !isRead ? "bg-copper/[0.025]" : "bg-white"
                }`}
              >
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-surface text-sm font-semibold text-coffee-dark">
                    {message.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate text-sm font-semibold text-coffee-dark">
                          {message.name}
                        </h2>

                        {!isRead && (
                          <span className="rounded-full bg-copper/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-copper">
                            {t("adminMessages.new")}
                          </span>
                        )}
                      </div>

                      <span className="shrink-0 text-[10px] text-coffee-muted">
                        {new Date(message.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-xs text-coffee-muted">
                      {message.email}
                    </p>

                    <p className="mt-1 truncate text-xs text-coffee-muted">
                      {message.phone}
                    </p>

                    {message.subject && (
                      <p className="mt-3 text-sm font-medium text-coffee-dark">
                        {message.subject}
                      </p>
                    )}

                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-coffee-muted">
                      {message.message}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isActionLoading}
                        onClick={() => handleOpenMessage(message)}
                        className="rounded-lg bg-coffee-surface px-3 py-2 text-[10px] font-semibold text-coffee-dark transition-colors hover:bg-coffee-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {t("adminMessages.readMessage")}
                      </button>

                      <button
                        type="button"
                        disabled={isActionLoading}
                        onClick={() => handleToggleRead(message)}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isRead ? (
                          <>
                            <HiEnvelope />
                            {t("adminMessages.markUnread")}
                          </>
                        ) : (
                          <>
                            <HiEnvelopeOpen />
                            {t("adminMessages.markRead")}
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={isActionLoading}
                        onClick={() => handleDeleteMessage(message)}
                        aria-label={`${t("adminMessages.delete")} ${message.name}`}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-red-500 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <HiTrash />
                        {t("adminMessages.delete")}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedMessage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseMessage();
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-coffee-dark/10 p-5 sm:p-6">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-copper">
                  {t("adminMessages.customerMessage")}
                </p>

                <h2 className="mt-1 font-display text-2xl text-coffee-dark">
                  {selectedMessage.subject || t("adminMessages.message")}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseMessage}
                aria-label={t("adminMessages.closeMessage")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark focus:outline-none"
              >
                <HiXMark className="text-xl" />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-coffee-surface font-semibold text-coffee-dark">
                  {selectedMessage.name?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="text-sm font-semibold text-coffee-dark">
                    {selectedMessage.name}
                  </p>

                  <p className="text-xs text-coffee-muted">
                    {selectedMessage.email}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 rounded-xl bg-coffee-surface p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-coffee-muted">
                    {t("adminMessages.phone")}
                  </p>

                  {selectedMessage.phone ? (
                    <a
                      href={`tel:${selectedMessage.phone}`}
                      className="mt-1 flex items-center gap-2 text-sm text-coffee-dark hover:text-ethiopian-green"
                    >
                      <HiPhone />
                      {selectedMessage.phone}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-coffee-muted">
                      {t("adminMessages.notProvided")}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-wider text-coffee-muted">
                    {t("adminMessages.received")}
                  </p>

                  <p className="mt-1 text-sm text-coffee-dark">
                    {new Date(selectedMessage.createdAt).toLocaleString(
                      "en-US",
                      {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }
                    )}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("adminMessages.email")}
                </p>

                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="block rounded-xl border border-coffee-dark/10 p-4 text-sm text-coffee-dark transition-colors hover:border-ethiopian-green hover:text-ethiopian-green"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div>
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("adminMessages.message")}
                </p>

                <p className="whitespace-pre-wrap rounded-xl border border-coffee-dark/10 p-5 text-sm leading-7 text-coffee-text">
                  {selectedMessage.message}
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-coffee-dark/10 pt-5 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => handleDeleteMessage(selectedMessage)}
                  disabled={actionLoading === selectedMessage._id}
                  className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50"
                >
                  <HiTrash />
                  {t("adminMessages.delete")}
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCloseMessage}
                    className="rounded-xl border border-coffee-dark/10 px-5 py-3 text-xs font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark"
                  >
                    {t("adminMessages.closeMessage")}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleRead(selectedMessage)}
                    disabled={actionLoading === selectedMessage._id}
                    className="flex items-center justify-center gap-2 rounded-xl bg-ethiopian-green px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-coffee-dark"
                  >
                    {selectedMessage.isRead ? (
                      <>
                        <HiEnvelope />
                        {t("adminMessages.markUnread")}
                      </>
                    ) : (
                      <>
                        <HiEnvelopeOpen />
                        {t("adminMessages.markRead")}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;