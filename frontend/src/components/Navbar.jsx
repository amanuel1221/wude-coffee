import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Our Story", path: "/story" },
  { name: "Experience", path: "/experience" },
  { name: "Visit", path: "/visit" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-coffee-dark/10 bg-[#F7F7F5]/95 shadow-[0_2px_15px_rgba(36,26,21,0.06)] backdrop-blur-md"
          : "border-coffee-dark/10 bg-[#F7F7F5] shadow-[0_2px_15px_rgba(36,26,21,0.04)]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:h-22 sm:px-6 md:h-24 md:px-8 lg:px-10"
      >
        <NavLink
          to="/"
          onClick={closeMenu}
          aria-label="Wude Coffee Home"
          className="relative z-50 flex shrink-0 items-center focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
        >
          <img
            src="/wude-logo.svg"
            alt="Wude Coffee"
            decoding="async"
            className="h-auto w-24 object-contain sm:w-28 md:w-32 lg:w-36 xl:w-40"
          />
        </NavLink>

        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `group relative py-2 text-sm font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-copper ${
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
                    className={`absolute bottom-0 left-0 h-px bg-copper transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <NavLink
            to="/menu"
            aria-label="Explore the Wude Coffee menu"
            className="group inline-flex items-center gap-2 rounded-coffee-md bg-coffee px-5 py-3 text-sm font-semibold text-coffee-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <span>Explore Menu</span>
            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </NavLink>
        </div>

        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full text-coffee-dark transition-colors duration-300 hover:bg-coffee-surface focus:outline-none focus:ring-2 focus:ring-copper sm:h-11 sm:w-11 lg:hidden"
        >
          {isMenuOpen ? (
            <HiXMark aria-hidden="true" className="text-2xl" />
          ) : (
            <HiBars3 aria-hidden="true" className="text-2xl" />
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-40 bg-coffee-bg transition-all duration-500 lg:hidden ${
          isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8 sm:pt-32 md:px-12">
          <div className="mb-8 sm:mb-10">
            <img
              src="/wude-logo.svg"
              alt="Wude Coffee"
              className="h-auto w-28 object-contain sm:w-32 md:w-36"
            />
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="group flex items-center border-b border-coffee-dark/10 py-4 font-display text-3xl text-coffee-dark transition-colors duration-300 hover:text-coffee focus:outline-none focus:ring-2 focus:ring-copper sm:py-5 sm:text-4xl md:text-5xl"
              >
                <span
                  aria-hidden="true"
                  className="mr-4 font-sans text-[10px] font-medium tracking-widest text-coffee-muted sm:text-xs"
                >
                  0{index + 1}
                </span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto pt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-coffee-muted">
              Come share a cup
            </p>

            <NavLink
              to="/menu"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              aria-label="Explore menu from mobile menu"
              className="group flex w-full items-center justify-between rounded-coffee-md bg-coffee px-5 py-4 font-medium text-coffee-white transition-colors duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 sm:px-6 sm:py-5"
            >
              <span>Explore Menu</span>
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

export default Navbar;