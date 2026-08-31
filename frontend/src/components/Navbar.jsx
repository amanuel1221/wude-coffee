import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiBars3,
  HiXMark,
  HiArrowRight,
} from "react-icons/hi2";

const defaultNavLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Our Story", path: "/story" },
  { name: "Experience", path: "/experience" },
  { name: "Visit", path: "/visit" },
  { name: "Contact", path: "/contact" },
];

const Navbar = ({
  logoSrc = "/ss.svg",
  logoAlt = "Wude Coffee House",
  navLinks = defaultNavLinks,
  ctaText = "Explore Menu",
  ctaPath = "/menu",
  mobileCtaSubtext = "Come slow down. Stay awhile.",
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* Scroll State */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Close Mobile Menu on Desktop Resize */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* Lock Body Scroll When Mobile Menu is Open */
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* =========================
          NAVBAR
      ========================== */}
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "bg-coffee-light/95 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 md:h-22 md:px-8 lg:h-24 lg:px-10"
        >
          {/* =========================
              BRAND LOGO
          ========================== */}
        {/* Brand Logo */}
{/* =========================
    BRAND LOGO
========================== */}
<NavLink
  to="/"
  onClick={closeMenu}
  aria-label="Wude Coffee House Home"
  className="group relative z-[120] flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4"
>
  <div className="h-14 w-32 sm:h-16 sm:w-36 lg:h-[72px] lg:w-40">
    <img
      src={logoSrc}
      alt={logoAlt}
      decoding="async"
      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
    />
  </div>
</NavLink>

          {/* =========================
              DESKTOP NAVIGATION
          ========================== */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
                    isActive
                      ? "text-coffee-dark"
                      : "text-coffee-muted hover:text-coffee-dark"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-copper transition-all duration-300 ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* =========================
              DESKTOP CTA
          ========================== */}
          <div className="hidden lg:block">
            <NavLink
              to={ctaPath}
              className="group inline-flex items-center gap-2 rounded-coffee-md bg-ethiopian-green px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
            >
              <span>{ctaText}</span>

              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>
          </div>

          {/* =========================
              MOBILE MENU BUTTON
          ========================== */}
          <button
            type="button"
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="relative z-[120] flex h-11 w-11 items-center justify-center rounded-full text-coffee-dark transition-colors duration-300 hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            {isMenuOpen ? (
              <HiXMark
                aria-hidden="true"
                className="text-2xl"
              />
            ) : (
              <HiBars3
                aria-hidden="true"
                className="text-2xl"
              />
            )}
          </button>
        </nav>
      </header>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-[90] bg-coffee-bg transition-all duration-500 lg:hidden ${
          isMenuOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div className="flex h-full w-full flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8 sm:pt-32 md:px-12">
          {/* =========================
              MOBILE BRAND
          ========================== */}
          <div
            className={`mb-8 flex items-baseline transition-all duration-500 sm:mb-10 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-5 opacity-0"
            }`}
          >
            <span className="font-display text-3xl font-semibold tracking-tight text-coffee-dark sm:text-4xl">
              WUDE
            </span>

            <span className="ml-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-[10px]">
              Coffee House
            </span>
          </div>

          {/* =========================
              MOBILE NAVIGATION LINKS
          ========================== */}
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col"
          >
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="group flex w-full items-center border-b border-coffee-dark/10 py-4 font-display text-3xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-inset sm:py-5 sm:text-4xl md:text-5xl"
              >
                {({ isActive }) => (
                  <>
                    {/* NUMBER */}
                    <span
                      aria-hidden="true"
                      className={`mr-4 min-w-[24px] font-sans text-[10px] font-medium tracking-[0.2em] sm:min-w-[30px] sm:text-xs ${
                        isActive
                          ? "text-copper"
                          : "text-coffee-muted"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* LINK NAME */}
                    <span
                      className={`transition-colors duration-300 ${
                        isActive
                          ? "text-ethiopian-green"
                          : "text-coffee-dark group-hover:text-ethiopian-green"
                      }`}
                    >
                      {link.name}
                    </span>

                    {/* ACTIVE INDICATOR */}
                    <span
                      aria-hidden="true"
                      className={`ml-auto h-2 w-2 shrink-0 rounded-full bg-copper transition-all duration-300 ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* =========================
              MOBILE CTA
          ========================== */}
          <div
            className={`mt-auto pt-10 transition-all duration-500 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
              {mobileCtaSubtext}
            </p>

            <NavLink
              to={ctaPath}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="group flex w-full items-center justify-between rounded-coffee-md bg-ethiopian-green px-5 py-4 font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:px-6 sm:py-5"
            >
              <span>{ctaText}</span>

              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

Navbar.propTypes = {
  logoSrc: PropTypes.string,
  logoAlt: PropTypes.string,

  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),

  ctaText: PropTypes.string,
  ctaPath: PropTypes.string,
  mobileCtaSubtext: PropTypes.string,
};

export default Navbar;