import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  HiHome,
  HiCake,
  HiChatBubbleLeftRight,
  HiChartBar,
  HiXMark,
  HiArrowTopRightOnSquare,
} from "react-icons/hi2";

import { getUnreadMessageCount } from "../../api/message";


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


const AdminSidebar = ({
  isOpen,
  onClose,
}) => {
  const [unreadCount, setUnreadCount] =
    useState(0);

  const [isLoadingCount, setIsLoadingCount] =
    useState(true);


  // ========================================
  // LOAD UNREAD MESSAGE COUNT
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const loadUnreadCount = async () => {
      try {
        const response =
          await getUnreadMessageCount();

        if (!isMounted) {
          return;
        }

        const count = Number(
          response?.count ??
            response?.unreadCount ??
            0
        );

        setUnreadCount(
          Number.isFinite(count)
            ? count
            : 0
        );
      } catch (error) {
        console.error(
          "Failed to load unread message count:",
          error
        );

        if (isMounted) {
          setUnreadCount(0);
        }
      } finally {
        if (isMounted) {
          setIsLoadingCount(false);
        }
      }
    };

    loadUnreadCount();

    return () => {
      isMounted = false;
    };
  }, []);


  // ========================================
  // BADGE
  // ========================================

  const renderMessageBadge = (
    isActive
  ) => {
    if (isLoadingCount) {
      return (
        <span
          aria-hidden="true"
          className={`
            ml-auto
            h-2
            w-2
            animate-pulse
            rounded-full

            ${
              isActive
                ? "bg-ethiopian-green"
                : "bg-copper"
            }
          `}
        />
      );
    }

    if (unreadCount <= 0) {
      return null;
    }

    return (
      <span
        aria-label={`${unreadCount} unread messages`}
        className={`
          ml-auto
          flex
          h-5
          min-w-5
          items-center
          justify-center
          rounded-full
          px-1.5
          text-[10px]
          font-bold

          ${
            isActive
              ? "bg-ethiopian-green text-white"
              : "bg-copper text-white"
          }
        `}
      >
        {unreadCount > 99
          ? "99+"
          : unreadCount}
      </span>
    );
  };


  return (
    <>
      {/* =========================================
          MOBILE OVERLAY
      ========================================== */}

      <div
        onClick={onClose}
        aria-hidden="true"
        className={`
          fixed
          inset-0
          z-40
          bg-black/40
          backdrop-blur-sm
          transition-opacity
          duration-300

          lg:hidden

          ${
            isOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      />


      {/* =========================================
          SIDEBAR
      ========================================== */}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-[270px]
          flex-col
          border-r
          border-coffee-dark/10
          bg-[#F7F7F5]
          transition-transform
          duration-300

          lg:sticky
          lg:top-0
          lg:h-screen
          lg:w-[250px]
          lg:translate-x-0

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* =========================================
            SIDEBAR HEADER
        ========================================== */}

        <div
          className="
            flex
            h-20
            shrink-0
            items-center
            justify-between
            border-b
            border-coffee-dark/10
            px-5

            lg:h-24
            lg:px-6
          "
        >
          <NavLink
            to="/admin"
            onClick={onClose}
            aria-label="Wude Coffee Admin Dashboard"
            className="
              flex
              items-center
              gap-3
              rounded-lg

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-full
                bg-white
                shadow-sm
                ring-1
                ring-coffee-dark/10
              "
            >
              <div className="h-14 w-32 sm:h-16 sm:w-36 lg:h-[72px] lg:w-40">
    
    
  
              <img
                src="/ss.svg"
                alt="Wude Coffee Logo"
                width="44"
                height="44"
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"

                
              />
              </div>
            </div>

            <div>
              <p
                className="
                  font-display
                  text-lg
                  font-semibold
                  leading-none
                  tracking-tight
                  text-coffee-dark
                "
              >
                WUDE
              </p>

              <p
                className="
                  mt-1
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-copper-dark
                "
              >
                Admin Panel
              </p>
            </div>
          </NavLink>


          {/* Mobile close */}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin sidebar"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              text-coffee-muted
              transition-colors
              duration-200

              hover:bg-coffee-surface
              hover:text-coffee-dark

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper

              lg:hidden
            "
          >
            <HiXMark
              aria-hidden="true"
              className="text-xl"
            />
          </button>
        </div>


        {/* =========================================
            NAVIGATION
        ========================================== */}

        <div
          className="
            flex-1
            overflow-y-auto
            px-4
            py-7
          "
        >
          <p
            className="
              px-3
              text-[9px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-coffee-muted
            "
          >
            Management
          </p>

          <nav
            aria-label="Admin sidebar navigation"
            className="
              mt-4
              space-y-1
            "
          >
            {adminLinks.map(
              (link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={
                      link.path ===
                      "/admin"
                    }
                    onClick={onClose}
                    className={({
                      isActive,
                    }) =>
                      `
                        group
                        relative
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
                      `
                    }
                  >
                    {({
                      isActive,
                    }) => (
                      <>
                        {/* Active indicator */}

                        <span
                          aria-hidden="true"
                          className={`
                            absolute
                            left-0
                            top-1/2
                            h-6
                            w-1
                            -translate-y-1/2
                            rounded-r-full
                            bg-ethiopian-green
                            transition-all
                            duration-200

                            ${
                              isActive
                                ? "opacity-100"
                                : "opacity-0"
                            }
                          `}
                        />


                        {/* Icon */}

                        <Icon
                          aria-hidden="true"
                          className={`
                            shrink-0
                            text-lg
                            transition-colors
                            duration-200

                            ${
                              isActive
                                ? "text-ethiopian-green"
                                : "text-coffee-muted group-hover:text-coffee-dark"
                            }
                          `}
                        />


                        {/* Name */}

                        <span className="truncate">
                          {link.name}
                        </span>


                        {/* Message count */}

                        {link.name ===
                          "Messages" &&
                          renderMessageBadge(
                            isActive
                          )}
                      </>
                    )}
                  </NavLink>
                );
              }
            )}
          </nav>
        </div>


        {/* =========================================
            BOTTOM
        ========================================== */}

        <div
          className="
            shrink-0
            border-t
            border-coffee-dark/10
            p-4

            lg:p-5
          "
        >
          <NavLink
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="
              group
              flex
              items-center
              gap-3
              rounded-xl
              px-3
              py-3
              text-sm
              text-coffee-muted
              transition-colors
              duration-200

              hover:bg-coffee-surface
              hover:text-coffee-dark

              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-copper
            "
          >
            <span
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-lg
                bg-white
                text-coffee-muted
                shadow-sm

                group-hover:text-coffee-dark
              "
            >
              <HiArrowTopRightOnSquare
                aria-hidden="true"
                className="text-base"
              />
            </span>

            <span className="flex-1">
              <span
                className="
                  block
                  text-xs
                  font-semibold
                  text-coffee-dark
                "
              >
                View Website
              </span>

              <span
                className="
                  mt-0.5
                  block
                  text-[9px]
                  text-coffee-muted
                "
              >
                Open Wude Coffee
              </span>
            </span>
          </NavLink>


          <div className="mt-3 px-3">
            <p
              className="
                text-[9px]
                uppercase
                tracking-[0.18em]
                text-coffee-muted
              "
            >
              Wude Admin · v1.0
            </p>
          </div>
        </div>

      </aside>
    </>
  );
};


AdminSidebar.propTypes = {
  isOpen:
    PropTypes.bool.isRequired,

  onClose:
    PropTypes.func.isRequired,
};


export default AdminSidebar;