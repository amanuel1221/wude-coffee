import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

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

import { getCurrentAdmin, logoutAdmin } from "../../api/admin";
import { getUnreadMessageCount } from "../../api/message";

const adminLinks = [
  {
    key: "dashboard",
    path: "/admin",
    icon: HiHome,
  },
  {
    key: "menu",
    path: "/admin/menu",
    icon: HiCake,
  },
  {
    key: "reviews",
    path: "/admin/reviews",
    icon: HiStar,
  },
  {
    key: "messages",
    path: "/admin/messages",
    icon: HiChatBubbleLeftRight,
  },
  {
    key: "analytics",
    path: "/admin/analytics",
    icon: HiChartBar,
  },
];

const AdminHeader = ({ onMenuClick, onLogout, adminName }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [currentAdminName, setCurrentAdminName] = useState(
    adminName || "Admin"
  );
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const closeMobileNav = () => {
    setIsMobileNavOpen(false);
  };

  useEffect(() => {
    let isMounted = true;

    const loadAdminData = async () => {
      try {
        const [adminResponse, messageResponse] = await Promise.all([
          getCurrentAdmin(),
          getUnreadMessageCount(),
        ]);

        if (!isMounted) {
          return;
        }

        const user = adminResponse?.user;

        if (user) {
          const name =
            user.username || user.firstName || user.name || "Admin";

          setCurrentAdminName(name);
        }

        const count = Number(
          messageResponse?.count ?? messageResponse?.unreadCount ?? 0
        );

        setUnreadCount(Number.isFinite(count) ? count : 0);
      } catch (error) {
        console.error("Failed to load admin header data:", error);
      }
    };

    loadAdminData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    try {
      setIsLoggingOut(true);
      closeMobileNav();

      await logoutAdmin();

      if (onLogout) {
        onLogout();
      }

      navigate("/admin/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Admin logout error:", error);

      navigate("/admin/login", {
        replace: true,
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const firstLetter =
    currentAdminName.charAt(0).toUpperCase() || "A";

  return (
    <header className="sticky top-0 z-40 border-b border-coffee-dark/10 bg-[#F7F7F5]/95 backdrop-blur-md">
      <div className="flex h-20 items-center justify-between px-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label={t("adminHeader.toggleSidebar")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-coffee-dark transition-colors hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            <HiBars3 aria-hidden="true" className="text-xl" />
          </button>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-copper">
              {t("adminHeader.wudeCoffee")}
            </p>

            <h1 className="mt-0.5 font-display text-xl leading-tight text-coffee-dark sm:text-2xl">
              {t("adminHeader.adminDashboard")}
            </h1>
          </div>
        </div>

        <nav
          aria-label={t("adminHeader.adminPrimaryNavigation")}
          className="hidden items-center gap-1 lg:flex"
        >
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const isMessages = link.key === "messages";

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/admin"}
                className={({ isActive }) => `
                  group relative flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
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
                        absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-ethiopian-green transition-all duration-200 ${
                          isActive
                            ? "w-5 opacity-100"
                            : "w-0 opacity-0"
                        }
                      `}
                    />

                    <Icon
                      aria-hidden="true"
                      className={`
                        text-base transition-colors duration-200 ${
                          isActive
                            ? "text-ethiopian-green"
                            : "text-coffee-muted group-hover:text-coffee-dark"
                        }
                      `}
                    />

                    <span>{t(`adminHeader.${link.key}`)}</span>

                    {isMessages && unreadCount > 0 && (
                      <span
                        aria-label={t("adminHeader.unreadMessages", {
                          count: unreadCount,
                        })}
                        className="flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 text-[9px] font-bold text-white"
                      >
                        {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ethiopian-green/10 text-sm font-semibold text-ethiopian-green">
              {firstLetter}
            </div>

            <div className="hidden lg:block">
              <p className="text-xs font-semibold text-coffee-dark">
                {currentAdminName}
              </p>

              <p className="text-[9px] uppercase tracking-wider text-coffee-muted">
                {t("adminHeader.administrator")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            aria-label={t("adminHeader.logoutSession")}
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-muted transition-all duration-200 hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoggingOut ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-coffee-muted/30 border-t-coffee-muted" />
            ) : (
              <HiArrowRightOnRectangle
                aria-hidden="true"
                className="text-lg"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            aria-label={
              isMobileNavOpen
                ? t("adminHeader.closeMobileNavigation")
                : t("adminHeader.openMobileNavigation")
            }
            aria-expanded={isMobileNavOpen}
            aria-controls="admin-header-mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-dark transition-colors hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            {isMobileNavOpen ? (
              <HiXMark aria-hidden="true" className="text-xl" />
            ) : (
              <HiBars3 aria-hidden="true" className="text-xl" />
            )}
          </button>
        </div>
      </div>

      <div
        id="admin-header-mobile-nav"
        className={`
          overflow-hidden border-t border-coffee-dark/10 bg-[#F7F7F5] transition-all duration-300 lg:hidden ${
            isMobileNavOpen
              ? "max-h-[480px] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }
        `}
      >
        <nav
          aria-label={t("adminHeader.mobileNavigation")}
          className="px-5 py-4 sm:px-6"
        >
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-coffee-surface p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 text-sm font-semibold text-ethiopian-green">
              {firstLetter}
            </div>

            <div>
              <p className="text-sm font-semibold text-coffee-dark">
                {currentAdminName}
              </p>

              <p className="text-xs text-coffee-muted">
                {t("adminHeader.wudeAdministrator")}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              const isMessages = link.key === "messages";

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/admin"}
                  onClick={closeMobileNav}
                  className={({ isActive }) => `
                    group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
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
                          text-lg ${
                            isActive
                              ? "text-ethiopian-green"
                              : "text-coffee-muted"
                          }
                        `}
                      />

                      <span>{t(`adminHeader.${link.key}`)}</span>

                      {isMessages && unreadCount > 0 && (
                        <span
                          aria-label={t("adminHeader.unreadMessages", {
                            count: unreadCount,
                          })}
                          className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-copper px-1.5 text-[10px] font-bold text-white"
                        >
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            aria-label={
              isLoggingOut
                ? t("adminHeader.loggingOut")
                : t("adminHeader.logout")
            }
            className="mt-3 flex w-full items-center gap-3 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoggingOut ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-red-300 border-t-red-600" />
            ) : (
              <HiArrowRightOnRectangle
                aria-hidden="true"
                className="text-lg"
              />
            )}

            <span>
              {isLoggingOut
                ? t("adminHeader.loggingOut")
                : t("adminHeader.logout")}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};

AdminHeader.propTypes = {
  onMenuClick: PropTypes.func,
  onLogout: PropTypes.func,
  adminName: PropTypes.string,
};

export default AdminHeader;