import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";

const defaultNavLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Our Story", path: "/story" },
  { name: "Experience", path: "/experience" },
  { name: "Visit", path: "/visit" },
  { name: "Contact", path: "/contact" },
];

const Navbar = ({
  logoSrc = "/wuda.jpg",
  logoAlt = "Wude Coffee",
  navLinks = defaultNavLinks,
  ctaText = "Explore Menu",
  ctaPath = "/menu",
  mobileCtaSubtext = "Come share a cup",
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* Scroll State Handler */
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

  /* Lock body scroll when mobile drawer is expanded */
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-coffee-dark/10 bg-[#F7F7F5]/95 backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? "shadow-[0_6px_25px_rgba(36,26,21,0.07)]"
          : "shadow-[0_2px_12px_rgba(36,26,21,0.03)]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-6 md:h-22 md:px-8 lg:h-24 lg:px-10"
      >
        {/* Brand Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          aria-label={`${logoAlt} Home`}
          className="relative z-[60] flex shrink-0 items-center rounded focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
        >
      <div
  className="
    flex
    h-14
    w-14
    items-center
    justify-center
    overflow-hidden
    rounded-full
    bg-coffee-white
    shadow-[0_4px_18px_rgba(36,26,21,0.10)]
    ring-1
    ring-coffee-dark/10

    sm:h-16
    sm:w-16

    md:h-[68px]
    md:w-[68px]

    lg:h-[72px]
    lg:w-[72px]
  "
>
  <img
    src={logoSrc}
    alt={logoAlt}
    decoding="async"
    className="
      h-[84%]
      w-[84%]
      object-contain
    "
  />
</div>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `group relative py-2 text-[13px] font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 ${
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
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop Action CTA */}
        <div className="hidden lg:block">
          <NavLink
            to={ctaPath}
            aria-label={`${ctaText} - Navigate to ${ctaPath}`}
            className="group inline-flex items-center gap-2 rounded-coffee-md bg-ethiopian-green px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <span>{ctaText}</span>
            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </NavLink>
        </div>

        {/* Mobile Menu Toggle Toggle */}
        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-full text-coffee-dark transition-all duration-300 hover:bg-coffee-surface focus:outline-none focus:ring-2 focus:ring-copper sm:h-11 sm:w-11 lg:hidden"
        >
          <span className="transition-transform duration-300">
            {isMenuOpen ? (
              <HiXMark aria-hidden="true" className="text-2xl" />
            ) : (
              <HiBars3 aria-hidden="true" className="text-2xl" />
            )}
          </span>
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-50 bg-coffee-bg transition-all duration-500 lg:hidden ${
          isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8 sm:pt-30 md:px-12 md:pt-32">
          {/* Mobile Drawer Logo */}
          <div
            className={`mb-8 transition-all duration-500 sm:mb-10 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-auto w-28 object-contain sm:w-32 md:w-36"
            />
          </div>

          {/* Mobile Links */}
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="group flex items-center border-b border-coffee-dark/10 py-4 font-display text-3xl text-coffee-dark transition-all duration-500 hover:text-ethiopian-green focus:outline-none focus:ring-2 focus:ring-copper sm:py-5 sm:text-4xl md:text-5xl"
                style={{
                  transitionDelay: isMenuOpen
                    ? `${index * 60 + 100}ms`
                    : "0ms",
                }}
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`mr-4 font-sans text-[9px] font-medium tracking-[0.2em] transition-colors duration-300 sm:text-xs ${
                        isActive ? "text-copper" : "text-coffee-muted"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{link.name}</span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto h-2 w-2 rounded-full bg-copper transition-all duration-300 ${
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

          {/* Mobile CTA Area */}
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
              aria-label={`${ctaText} from mobile menu`}
              className="group flex w-full items-center justify-between rounded-coffee-md bg-ethiopian-green px-5 py-4 font-medium text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 sm:px-6 sm:py-5"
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
    </header>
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