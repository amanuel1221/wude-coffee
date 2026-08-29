import PropTypes from "prop-types";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HiBars3,
  HiXMark,
  HiArrowRightOnRectangle,
  HiHome,
  HiCake,
  HiChatBubbleLeftRight,
  HiChartBar,
} from "react-icons/hi2";

const adminLinks = [
  { name: "Dashboard", path: "/admin", icon: HiHome },
  { name: "Menu", path: "/admin/menu", icon: HiCake },
  { name: "Messages", path: "/admin/messages", icon: HiChatBubbleLeftRight },
  { name: "Analytics", path: "/admin/analytics", icon: HiChartBar },
];

const AdminHeader = ({ onMenuClick, onLogout, adminName = "Admin" }) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const navigate = useNavigate();

  const closeMobileNav = () => setIsMobileNavOpen(false);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem("admin");
      navigate("/admin/login");
    }
    closeMobileNav();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-coffee-dark/10 bg-[#F7F7F5]/95 backdrop-blur-md">
      <div className="flex h-20 items-center justify-between px-5 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Toggle admin sidebar navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full text-coffee-dark transition-colors duration-200 hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            <HiBars3 aria-hidden="true" className="text-xl" />
          </button>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-copper-dark">
              Wude Coffee
            </p>
            <h1 className="mt-0.5 font-display text-xl leading-tight text-coffee-dark sm:text-2xl">
              Admin Dashboard
            </h1>
          </div>
        </div>

        <nav aria-label="Admin primary navigation" className="hidden items-center gap-1 lg:flex">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/admin"}
                className={({ isActive }) => `
                  group relative flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper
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
                      className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-ethiopian-green transition-all duration-200 ${
                        isActive ? "w-5 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                    <Icon
                      aria-hidden="true"
                      className={`text-base transition-colors duration-200 ${
                        isActive ? "text-ethiopian-green" : "text-coffee-muted group-hover:text-coffee-dark"
                      }`}
                    />
                    <span>{link.name}</span>
                    {link.name === "Messages" && (
                      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 text-[9px] font-bold text-white">
                        7
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ethiopian-green/10 text-sm font-semibold text-ethiopian-green">
              {adminName.charAt(0).toUpperCase()}
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold text-coffee-dark">{adminName}</p>
              <p className="text-[9px] uppercase tracking-wider text-coffee-muted">Administrator</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout of admin session"
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-muted transition-all duration-200 hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            <HiArrowRightOnRectangle aria-hidden="true" className="text-lg" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            aria-label={isMobileNavOpen ? "Close mobile navigation" : "Open mobile navigation"}
            aria-expanded={isMobileNavOpen}
            aria-controls="admin-header-mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-dark transition-colors hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            {isMobileNavOpen ? <HiXMark aria-hidden="true" className="text-xl" /> : <HiBars3 aria-hidden="true" className="text-xl" />}
          </button>
        </div>
      </div>

      <div
        id="admin-header-mobile-nav"
        className={`overflow-hidden border-t border-coffee-dark/10 bg-[#F7F7F5] transition-all duration-300 lg:hidden ${
          isMobileNavOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <nav aria-label="Mobile admin navigation" className="px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-1">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/admin"}
                  onClick={closeMobileNav}
                  className={({ isActive }) => `
                    group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper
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
                        className={`text-lg ${isActive ? "text-ethiopian-green" : "text-coffee-muted"}`}
                      />
                      <span>{link.name}</span>
                      {link.name === "Messages" && (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-copper px-1.5 text-[10px] font-bold text-white">
                          7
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
            className="mt-3 flex w-full items-center gap-3 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
          >
            <HiArrowRightOnRectangle aria-hidden="true" className="text-lg" />
            <span>Logout</span>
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