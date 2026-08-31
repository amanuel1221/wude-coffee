import { useEffect, useMemo, useState } from "react";

import {
  HiChatBubbleLeftRight,
  HiEye,
  HiCake,
  HiArrowTrendingUp,
  HiArrowPath,
  HiExclamationTriangle,
} from "react-icons/hi2";

import {
  getAnalytics,
} from "../../api/analytics";

import {
  getMessages,
} from "../../api/message";

import {
  getMenuItems,
} from "../../api/menu";


// =====================================================
// HELPERS
// =====================================================

const formatNumber = (value = 0) => {
  return Number(value || 0).toLocaleString();
};


// =====================================================
// DASHBOARD
// =====================================================

const AdminDashboard = () => {
  const [analytics, setAnalytics] =
    useState(null);

  const [messages, setMessages] =
    useState([]);

  const [menuItems, setMenuItems] =
    useState([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [isRefreshing, setIsRefreshing] =
    useState(false);


  // ===================================================
  // LOAD DASHBOARD DATA
  // ===================================================

  const loadDashboard = async (
    showRefresh = false
  ) => {
    try {
      if (showRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      setError("");


      const [
        analyticsResponse,
        messagesResponse,
        menuResponse,
      ] = await Promise.all([
        getAnalytics(7),
        getMessages(),
        getMenuItems(),
      ]);


      // Analytics

      setAnalytics(
        analyticsResponse || null
      );


      // Messages

      setMessages(
        messagesResponse?.messages ||
          []
      );


      // Menu

      setMenuItems(
        menuResponse?.menuItems ||
          []
      );
    } catch (requestError) {
      console.error(
        "Failed to load dashboard:",
        requestError
      );

      setError(
        requestError.message ||
          "Failed to load dashboard data."
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };


  // ===================================================
  // INITIAL LOAD
  // ===================================================

  useEffect(() => {
    loadDashboard();
  }, []);


  // ===================================================
  // MESSAGE STATS
  // ===================================================

  const totalMessages =
    messages.length;

  const unreadMessages =
    useMemo(() => {
      return messages.filter(
        (message) =>
          message.status ===
          "unread" ||
          message.isRead === false
      ).length;
    }, [messages]);


  // ===================================================
  // TODAY'S VISITORS
  // ===================================================

  const visitorsToday =
    Number(
      analytics?.today?.visitors ||
        0
    );


  // ===================================================
  // TOTAL VISITORS
  // ===================================================

  const totalVisitors =
    Number(
      analytics?.stats
        ?.totalVisitors || 0
    );


  // ===================================================
  // POPULAR ITEM
  // ===================================================

  /*
    We intentionally don't fake this.

    Your current menu API does not yet contain
    menu-item view counts.

    Later, when we track menu item views,
    this can become real.
  */

  const popularItem =
    menuItems.length > 0
      ? "Not tracked yet"
      : "No menu items";


  // ===================================================
  // RECENT MESSAGES
  // ===================================================

  const recentMessages =
    useMemo(() => {
      return [...messages]
        .sort((a, b) => {
          const dateA =
            new Date(
              a.createdAt ||
                a.updatedAt ||
                0
            );

          const dateB =
            new Date(
              b.createdAt ||
                b.updatedAt ||
                0
            );

          return (
            dateB.getTime() -
            dateA.getTime()
          );
        })
        .slice(0, 4);
    }, [messages]);


  // ===================================================
  // LOADING
  // ===================================================

  if (
    isLoading &&
    !analytics
  ) {
    return (
      <div
        className="
          flex
          min-h-[500px]
          items-center
          justify-center
        "
      >
        <div className="flex flex-col items-center">
          <div
            className="
              h-8
              w-8
              animate-spin
              rounded-full
              border-2
              border-coffee-dark/15
              border-t-ethiopian-green
            "
          />

          <p
            className="
              mt-4
              text-xs
              text-coffee-muted
            "
          >
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }


  return (
    <div>

      {/* =========================================
          HEADER
      ========================================== */}

      <div
        className="
          mb-8
          flex
          flex-col
          gap-4

          sm:flex-row
          sm:items-end
          sm:justify-between
        "
      >
        <div>
          <p
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-copper
            "
          >
            Overview
          </p>

          <h2
            className="
              mt-2
              font-display
              text-3xl
              text-coffee-dark

              sm:text-4xl
            "
          >
            Good afternoon, Wude.
          </h2>

          <p
            className="
              mt-2
              text-sm
              text-coffee-muted
            "
          >
            Here's what's happening with
            your coffee house.
          </p>
        </div>


        {/* Refresh */}

        <button
          type="button"
          onClick={() =>
            loadDashboard(true)
          }
          disabled={isRefreshing}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            self-start
            rounded-xl
            border
            border-coffee-dark/10
            bg-white
            px-4
            py-2.5
            text-xs
            font-semibold
            text-coffee-muted
            transition-all

            hover:bg-coffee-surface
            hover:text-coffee-dark

            disabled:cursor-not-allowed
            disabled:opacity-60

            sm:self-auto
          "
        >
          <HiArrowPath
            className={
              isRefreshing
                ? "animate-spin"
                : ""
            }
          />

          Refresh
        </button>
      </div>


      {/* =========================================
          ERROR
      ========================================== */}

      {error && (
        <div
          role="alert"
          className="
            mb-6
            flex
            items-start
            gap-3
            rounded-xl
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            text-xs
            leading-5
            text-red-600
          "
        >
          <HiExclamationTriangle className="mt-0.5 shrink-0 text-base" />

          <span>
            {error}
          </span>
        </div>
      )}


      {/* =========================================
          STATS
      ========================================== */}

      <div
        className="
          grid
          grid-cols-1
          gap-4

          sm:grid-cols-2

          xl:grid-cols-4
        "
      >

        {/* =====================================
            VISITORS
        ====================================== */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Total Visitors
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-2xl
                  text-coffee-dark
                "
              >
                {formatNumber(
                  totalVisitors
                )}
              </p>

              <p
                className="
                  mt-2
                  text-xs
                  text-coffee-muted
                "
              >
                +{formatNumber(
                  visitorsToday
                )} today
              </p>
            </div>

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-ethiopian-green/10
                text-ethiopian-green
              "
            >
              <HiEye className="text-lg" />
            </div>
          </div>
        </div>


        {/* =====================================
            MESSAGES
        ====================================== */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Messages
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-2xl
                  text-coffee-dark
                "
              >
                {formatNumber(
                  totalMessages
                )}
              </p>

              <p
                className="
                  mt-2
                  text-xs
                  text-coffee-muted
                "
              >
                {formatNumber(
                  unreadMessages
                )}{" "}
                unread
              </p>
            </div>

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-copper/10
                text-copper
              "
            >
              <HiChatBubbleLeftRight className="text-lg" />
            </div>
          </div>
        </div>


        {/* =====================================
            MENU
        ====================================== */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Menu Items
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-2xl
                  text-coffee-dark
                "
              >
                {formatNumber(
                  menuItems.length
                )}
              </p>

              <p
                className="
                  mt-2
                  text-xs
                  text-coffee-muted
                "
              >
                Currently listed
              </p>
            </div>

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-ethiopian-green/10
                text-ethiopian-green
              "
            >
              <HiCake className="text-lg" />
            </div>
          </div>
        </div>


        {/* =====================================
            POPULAR ITEM
        ====================================== */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Popular Item
              </p>

              <p
                className="
                  mt-3
                  truncate
                  font-display
                  text-2xl
                  text-coffee-dark
                "
              >
                {popularItem}
              </p>

              <p
                className="
                  mt-2
                  text-xs
                  text-coffee-muted
                "
              >
                Item views not tracked yet
              </p>
            </div>

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-warm-gold/10
                text-warm-gold
              "
            >
              <HiArrowTrendingUp className="text-lg" />
            </div>
          </div>
        </div>

      </div>


      {/* =========================================
          CONTENT
      ========================================== */}

      <div
        className="
          mt-8
          grid
          grid-cols-1
          gap-6

          xl:grid-cols-[1.5fr_1fr]
        "
      >

        {/* =======================================
            RECENT MESSAGES
        ======================================== */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-coffee-dark/10
              p-5
            "
          >
            <div>
              <h3
                className="
                  font-display
                  text-xl
                  text-coffee-dark
                "
              >
                Recent Messages
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  text-coffee-muted
                "
              >
                Latest messages from your
                customers.
              </p>
            </div>

            <a
              href="/admin/messages"
              className="
                text-xs
                font-semibold
                text-ethiopian-green
                transition-colors

                hover:text-coffee-dark
              "
            >
              View all
            </a>
          </div>


          <div>
            {recentMessages.length === 0 ? (
              <div
                className="
                  px-5
                  py-14
                  text-center
                "
              >
                <HiChatBubbleLeftRight
                  className="
                    mx-auto
                    text-3xl
                    text-coffee-muted/30
                  "
                />

                <p
                  className="
                    mt-3
                    text-sm
                    text-coffee-dark
                  "
                >
                  No messages yet
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-coffee-muted
                  "
                >
                  Customer messages will appear
                  here.
                </p>
              </div>
            ) : (
              recentMessages.map(
                (message) => {
                  const isUnread =
                    message.status ===
                      "unread" ||
                    message.isRead ===
                      false;

                  const firstLetter =
                    message.name
                      ?.charAt(0)
                      ?.toUpperCase() ||
                    "?";

                  const createdDate =
                    message.createdAt
                      ? new Date(
                          message.createdAt
                        ).toLocaleDateString(
                          "en-US",
                          {
                            month:
                              "short",
                            day:
                              "numeric",
                          }
                        )
                      : message.date ||
                        "";

                  return (
                    <div
                      key={
                        message._id ||
                        message.id
                      }
                      className="
                        flex
                        items-center
                        gap-4
                        border-b
                        border-coffee-dark/10
                        px-5
                        py-4

                        last:border-b-0
                      "
                    >

                      {/* Avatar */}

                      <div
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-coffee-surface
                          text-sm
                          font-semibold
                          text-coffee-dark
                        "
                      >
                        {firstLetter}
                      </div>


                      {/* Content */}

                      <div className="min-w-0 flex-1">
                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >
                          <p
                            className="
                              truncate
                              text-sm
                              font-semibold
                              text-coffee-dark
                            "
                          >
                            {message.name}
                          </p>

                          {isUnread && (
                            <span
                              aria-label="Unread"
                              className="
                                h-1.5
                                w-1.5
                                shrink-0
                                rounded-full
                                bg-copper
                              "
                            />
                          )}
                        </div>

                        <p
                          className="
                            truncate
                            text-xs
                            text-coffee-muted
                          "
                        >
                          {message.subject}
                        </p>
                      </div>


                      {/* Date */}

                      <span
                        className="
                          hidden
                          shrink-0
                          text-[10px]
                          text-coffee-muted

                          sm:block
                        "
                      >
                        {createdDate}
                      </span>
                    </div>
                  );
                }
              )
            )}
          </div>
        </div>


        {/* =======================================
            QUICK ACTIONS
        ======================================== */}

        <div
          className="
            rounded-2xl
            bg-coffee-dark
            p-6
            text-white
          "
        >
          <p
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-copper
            "
          >
            Quick Actions
          </p>

          <h3
            className="
              mt-3
              font-display
              text-2xl
            "
          >
            Manage Wude
          </h3>

          <p
            className="
              mt-2
              text-sm
              leading-6
              text-white/60
            "
          >
            Quickly update your menu or
            check messages from customers.
          </p>


          <div
            className="
              mt-6
              grid
              gap-3
            "
          >
            <a
              href="/admin/menu"
              className="
                rounded-xl
                bg-white
                px-4
                py-3
                text-center
                text-sm
                font-semibold
                text-coffee-dark
                transition-transform

                hover:-translate-y-0.5
              "
            >
              Manage Menu
            </a>

            <a
              href="/admin/messages"
              className="
                rounded-xl
                border
                border-white/20
                px-4
                py-3
                text-center
                text-sm
                font-semibold
                text-white
                transition-colors

                hover:bg-white/10
              "
            >
              View Messages
            </a>

            <a
              href="/admin/analytics"
              className="
                rounded-xl
                border
                border-white/20
                px-4
                py-3
                text-center
                text-sm
                font-semibold
                text-white
                transition-colors

                hover:bg-white/10
              "
            >
              View Analytics
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;