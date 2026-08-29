import { useState } from "react";
import {
  HiEnvelope,
  HiEnvelopeOpen,
  HiTrash,
  HiPhone,
  HiXMark,
} from "react-icons/hi2";

import { messages as initialMessages } from "../../data/adminData";

const AdminMessages = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const toggleRead = (id) => {
    setMessages((current) =>
      current.map((message) =>
        message.id === id
          ? {
              ...message,
              status:
                message.status === "read"
                  ? "unread"
                  : "read",
            }
          : message
      )
    );
  };

  const deleteMessage = (id) => {
    setMessages((current) =>
      current.filter((message) => message.id !== id)
    );

    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
          Customer communication
        </p>

        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl text-coffee-dark sm:text-4xl">
              Messages
            </h2>

            <p className="mt-2 text-sm text-coffee-muted">
              Messages sent through your contact form.
            </p>
          </div>

          <div className="rounded-full bg-copper/10 px-4 py-2 text-xs font-semibold text-copper">
            {messages.filter((m) => m.status === "unread").length} unread
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-coffee-dark/10 bg-white">
        {messages.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <HiEnvelope className="mx-auto text-4xl text-coffee-muted/40" />

            <h3 className="mt-4 font-display text-xl text-coffee-dark">
              No messages
            </h3>

            <p className="mt-2 text-sm text-coffee-muted">
              Your customer messages will appear here.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`group border-b border-coffee-dark/10 p-5 transition-colors last:border-b-0 ${
                message.status === "unread"
                  ? "bg-copper/[0.025]"
                  : "bg-white"
              }`}
            >
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-surface font-semibold text-coffee-dark">
                  {message.name.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-coffee-dark">
                        {message.name}
                      </h3>

                      {message.status === "unread" && (
                        <span className="rounded-full bg-copper/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-copper">
                          New
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] text-coffee-muted">
                      {message.date} · {message.time}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-coffee-muted">
                    {message.email}
                  </p>

                  <p className="mt-3 text-sm font-medium text-coffee-dark">
                    {message.subject}
                  </p>

                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-coffee-muted">
                    {message.message}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMessage(message);
                        toggleRead(message.id);
                      }}
                      className="rounded-lg bg-coffee-surface px-3 py-2 text-[10px] font-semibold text-coffee-dark transition-colors hover:bg-coffee-dark hover:text-white"
                    >
                      Read message
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleRead(message.id)}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark"
                    >
                      {message.status === "read" ? (
                        <>
                          <HiEnvelope />
                          Mark unread
                        </>
                      ) : (
                        <>
                          <HiEnvelopeOpen />
                          Mark read
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteMessage(message.id)}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-red-500 transition-colors hover:bg-red-50"
                    >
                      <HiTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-5 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-coffee-dark/10 p-5">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-copper">
                  Customer message
                </p>

                <h3 className="mt-1 font-display text-2xl text-coffee-dark">
                  {selectedMessage.subject}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark"
              >
                <HiXMark className="text-xl" />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-coffee-surface font-semibold">
                  {selectedMessage.name.charAt(0)}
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

              <div className="grid gap-3 rounded-xl bg-coffee-surface p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-coffee-muted">
                    Phone
                  </p>

                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="mt-1 flex items-center gap-2 text-sm text-coffee-dark"
                  >
                    <HiPhone />
                    {selectedMessage.phone}
                  </a>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-wider text-coffee-muted">
                    Received
                  </p>

                  <p className="mt-1 text-sm text-coffee-dark">
                    {selectedMessage.date} · {selectedMessage.time}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Message
                </p>

                <p className="rounded-xl border border-coffee-dark/10 p-5 text-sm leading-7 text-coffee-text">
                  {selectedMessage.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;