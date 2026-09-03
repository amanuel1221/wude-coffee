import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  HiBars3,
  HiXMark,
  HiArrowRightOnRectangle,
  HiHome,
  HiCake,
  HiChatBubbleLeftRight,
  HiChartBar,
  HiStar,
} from "react-icons/hi2";

import {
  getCurrentAdmin,
  logoutAdmin,
} from "../../api/admin";

import {
  getUnreadMessageCount,
} from "../../api/message";


const adminLinks = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: HiHome,
  },

  {
    name: "Menu",
    path: "/admin/menu",
    icon: HiCake,
  },
  {
      name: "Reviews",
      path: "/admin/reviews",
      icon: HiStar,
    },

  {
    name: "Messages",
    path: "/admin/messages",
    icon: HiChatBubbleLeftRight,
  },

  {
    name: "Analytics",
    path: "/admin/analytics",
    icon: HiChartBar,
  },
];


const AdminHeader = ({
  onMenuClick,
  onLogout,
  adminName,
}) => {
  const [isMobileNavOpen, setIsMobileNavOpen] =
    useState(false);

  const [currentAdminName, setCurrentAdminName] =
    useState(adminName || "Admin");

  const [unreadCount, setUnreadCount] =
    useState(0);

  const [isLoggingOut, setIsLoggingOut] =
    useState(false);

  const navigate = useNavigate();


  // ========================================
  // CLOSE MOBILE NAV
  // ========================================

  const closeMobileNav = () => {
    setIsMobileNavOpen(false);
  };


  // ========================================
  // LOAD ADMIN + MESSAGE COUNT
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const loadAdminData = async () => {
      try {
        const [
          adminResponse,
          messageResponse,
        ] = await Promise.all([
          getCurrentAdmin(),
          getUnreadMessageCount(),
        ]);

        if (!isMounted) {
          return;
        }


        // -------------------------------
        // ADMIN NAME
        // -------------------------------

        const user =
          adminResponse?.user;

        if (user) {
          const name =
            user.username ||
            user.firstName ||
            user.name ||
            "Admin";

          setCurrentAdminName(name);
        }


        // -------------------------------
        // UNREAD MESSAGES
        // -------------------------------

        const count =
          Number(
            messageResponse?.count ??
            messageResponse?.unreadCount ??
            0
          );

        setUnreadCount(
          Number.isFinite(count)
            ? count
            : 0
        );
      } catch (error) {
        console.error(
          "Failed to load admin header data:",
          error
        );
      }
    };


    loadAdminData();


    return () => {
      isMounted = false;
    };
  }, []);


  // ========================================
  // LOGOUT
  // ========================================

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    try {
      setIsLoggingOut(true);

      closeMobileNav();

      // Real backend logout.
      await logoutAdmin();

      // Allow parent layout to react
      // to logout if it supplied a handler.
      if (onLogout) {
        onLogout();
      }

      navigate("/admin/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Admin logout error:",
        error
      );

      // Even if the backend request fails,
      // take the admin back to login.
      //
      // The backend cookie will be checked
      // again by AdminProtectedRoute.

      navigate("/admin/login", {
        replace: true,
      });
    } finally {
      setIsLoggingOut(false);
    }
  };


  const firstLetter =
    currentAdminName
      .charAt(0)
      .toUpperCase() || "A";


  return (
    <header
      className="
        sticky
        top-0
        z-40
        border-b
        border-coffee-dark/10
        bg-[#F7F7F5]/95
        backdrop-blur-md
      "
    >
      <div
        className="
          flex
          h-20
          items-center
          justify-between
          px-5

          sm:px-6

          lg:px-8
        "
      >

        {/* =====================================
            LEFT
        ====================================== */}

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Toggle admin sidebar navigation"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              text-coffee-dark
              transition-colors

              hover:bg-coffee-surface

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper

              lg:hidden
            "
          >
            <HiBars3
              aria-hidden="true"
              className="text-xl"
            />
          </button>


          <div>
            <p
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-copper
              "
            >
              Wude Coffee
            </p>

            <h1
              className="
                mt-0.5
                font-display
                text-xl
                leading-tight
                text-coffee-dark

                sm:text-2xl
              "
            >
              Admin Dashboard
            </h1>
          </div>
        </div>


        {/* =====================================
            DESKTOP NAVIGATION
        ====================================== */}

        <nav
          aria-label="Admin primary navigation"
          className="
            hidden
            items-center
            gap-1

            lg:flex
          "
        >
          {adminLinks.map((link) => {
            const Icon =
              link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={
                  link.path ===
                  "/admin"
                }
                className={({
                  isActive,
                }) => `
                  group
                  relative
                  flex
                  items-center
                  gap-2
                  rounded-lg
                  px-3
                  py-2
                  text-xs
                  font-medium
                  transition-all
                  duration-200

                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-copper

                  ${
                    isActive
                      ? "bg-ethiopian-green/10 text-ethiopian-green"
                      : "text-coffee-muted hover:bg-coffee-surface hover:text-coffee-dark"
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`
                        absolute
                        bottom-0
                        left-1/2
                        h-0.5
                        -translate-x-1/2
                        rounded-full
                        bg-ethiopian-green
                        transition-all
                        duration-200

                        ${
                          isActive
                            ? "w-5 opacity-100"
                            : "w-0 opacity-0"
                        }
                      `}
                    />

                    <Icon
                      aria-hidden="true"
                      className={`
                        text-base
                        transition-colors
                        duration-200

                        ${
                          isActive
                            ? "text-ethiopian-green"
                            : "text-coffee-muted group-hover:text-coffee-dark"
                        }
                      `}
                    />

                    <span>
                      {link.name}
                    </span>


                    {/* MESSAGE BADGE */}

                    {link.name ===
                      "Messages" &&
                      unreadCount >
                        0 && (
                        <span
                          aria-label={`${unreadCount} unread messages`}
                          className="
                            flex
                            h-4
                            min-w-4
                            items-center
                            justify-center
                            rounded-full
                            bg-copper
                            px-1
                            text-[9px]
                            font-bold
                            text-white
                          "
                        >
                          {unreadCount >
                          99
                            ? "99+"
                            : unreadCount}
                        </span>
                      )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>


        {/* =====================================
            RIGHT
        ====================================== */}

        <div
          className="
            flex
            items-center
            gap-2

            sm:gap-3
          "
        >

          {/* ADMIN PROFILE */}

          <div
            className="
              hidden
              items-center
              gap-3

              sm:flex
            "
          >
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                bg-ethiopian-green/10
                text-sm
                font-semibold
                text-ethiopian-green
              "
            >
              {firstLetter}
            </div>

            <div
              className="
                hidden

                lg:block
              "
            >
              <p
                className="
                  text-xs
                  font-semibold
                  text-coffee-dark
                "
              >
                {currentAdminName}
              </p>

              <p
                className="
                  text-[9px]
                  uppercase
                  tracking-wider
                  text-coffee-muted
                "
              >
                Administrator
              </p>
            </div>
          </div>


          {/* LOGOUT */}

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            aria-label="Logout of admin session"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              text-coffee-muted
              transition-all
              duration-200

              hover:bg-red-50
              hover:text-red-600

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper

              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {isLoggingOut ? (
              <span
                className="
                  h-4
                  w-4
                  animate-spin
                  rounded-full
                  border-2
                  border-coffee-muted/30
                  border-t-coffee-muted
                "
              />
            ) : (
              <HiArrowRightOnRectangle
                aria-hidden="true"
                className="text-lg"
              />
            )}
          </button>


          {/* MOBILE NAV BUTTON */}

          <button
            type="button"
            onClick={() =>
              setIsMobileNavOpen(
                (prev) => !prev
              )
            }
            aria-label={
              isMobileNavOpen
                ? "Close mobile navigation"
                : "Open mobile navigation"
            }
            aria-expanded={
              isMobileNavOpen
            }
            aria-controls="admin-header-mobile-nav"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              text-coffee-dark
              transition-colors

              hover:bg-coffee-surface

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper

              lg:hidden
            "
          >
            {isMobileNavOpen ? (
              <HiXMark
                aria-hidden="true"
                className="text-xl"
              />
            ) : (
              <HiBars3
                aria-hidden="true"
                className="text-xl"
              />
            )}
          </button>

        </div>
      </div>


      {/* =====================================
          MOBILE NAVIGATION
      ====================================== */}

      <div
        id="admin-header-mobile-nav"
        className={`
          overflow-hidden
          border-t
          border-coffee-dark/10
          bg-[#F7F7F5]
          transition-all
          duration-300

          lg:hidden

          ${
            isMobileNavOpen
              ? "max-h-[480px] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }
        `}
      >
        <nav
          aria-label="Mobile admin navigation"
          className="
            px-5
            py-4

            sm:px-6
          "
        >

          {/* MOBILE ADMIN PROFILE */}

          <div
            className="
              mb-4
              flex
              items-center
              gap-3
              rounded-xl
              bg-coffee-surface
              p-4
            "
          >
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-ethiopian-green/10
                text-sm
                font-semibold
                text-ethiopian-green
              "
            >
              {firstLetter}
            </div>

            <div>
              <p
                className="
                  text-sm
                  font-semibold
                  text-coffee-dark
                "
              >
                {currentAdminName}
              </p>

              <p
                className="
                  text-xs
                  text-coffee-muted
                "
              >
                Wude Coffee Administrator
              </p>
            </div>
          </div>


          {/* MOBILE LINKS */}

          <div className="flex flex-col gap-1">
            {adminLinks.map((link) => {
              const Icon =
                link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={
                    link.path ===
                    "/admin"
                  }
                  onClick={
                    closeMobileNav
                  }
                  className={({
                    isActive,
                  }) => `
                    group
                    flex
                    items-center
                    gap-3
                    rounded-lg
                    px-4
                    py-3
                    text-sm
                    font-medium
                    transition-all
                    duration-200

                    focus:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-copper

                    ${
                      isActive
                        ? "bg-ethiopian-green/10 text-ethiopian-green"
                        : "text-coffee-muted hover:bg-coffee-surface hover:text-coffee-dark"
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        aria-hidden="true"
                        className={`
                          text-lg

                          ${
                            isActive
                              ? "text-ethiopian-green"
                              : "text-coffee-muted"
                          }
                        `}
                      />

                      <span>
                        {link.name}
                      </span>


                      {/* MOBILE MESSAGE BADGE */}

                      {link.name ===
                        "Messages" &&
                        unreadCount >
                          0 && (
                          <span
                            aria-label={`${unreadCount} unread messages`}
                            className="
                              ml-auto
                              flex
                              h-5
                              min-w-5
                              items-center
                              justify-center
                              rounded-full
                              bg-copper
                              px-1.5
                              text-[10px]
                              font-bold
                              text-white
                            "
                          >
                            {unreadCount >
                            99
                              ? "99+"
                              : unreadCount}
                          </span>
                        )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>


          {/* MOBILE LOGOUT */}

          <button
            type="button"
            onClick={
              handleLogout
            }
            disabled={isLoggingOut}
            className="
              mt-3
              flex
              w-full
              items-center
              gap-3
              rounded-lg
              border
              border-red-200
              px-4
              py-3
              text-sm
              font-medium
              text-red-600
              transition-colors
              duration-200

              hover:bg-red-50

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-red-300

              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {isLoggingOut ? (
              <span
                className="
                  h-5
                  w-5
                  animate-spin
                  rounded-full
                  border-2
                  border-red-300
                  border-t-red-600
                "
              />
            ) : (
              <HiArrowRightOnRectangle
                aria-hidden="true"
                className="text-lg"
              />
            )}

            <span>
              {isLoggingOut
                ? "Logging out..."
                : "Logout"}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};


AdminHeader.propTypes = {
  onMenuClick:
    PropTypes.func,

  onLogout:
    PropTypes.func,

  adminName:
    PropTypes.string,
};


export default AdminHeader;