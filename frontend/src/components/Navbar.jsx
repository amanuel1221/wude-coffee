import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";

const defaultNavLinks = [
  { key: "home", path: "/" },
  { key: "menu", path: "/products" },
  { key: "ourStory", path: "/story" },
  { key: "experience", path: "/experience" },
  { key: "visit", path: "/visit" },
  { key: "contact", path: "/contact" },
];

const Navbar = ({
  logoSrc = "/ss.svg",
  navLinks = defaultNavLinks,
  ctaPath = "/menu",
}) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  const isAmharic = i18n.language === "am";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${isScrolled ? "bg-coffee-light/95 shadow-lg backdrop-blur-md" : "bg-transparent"}`}>
        <nav aria-label={t("navbar.mainNavigation")} className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 md:h-22 md:px-8 lg:h-24 lg:px-10">
          <NavLink to="/" onClick={closeMenu} aria-label={t("navbar.logoAlt")} className="group relative z-[120] flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4">
            <div className="h-14 w-32 sm:h-16 sm:w-36 lg:h-[72px] lg:w-40">
              <img src={logoSrc} alt={t("navbar.logoAlt")} decoding="async" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
            </div>
          </NavLink>

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `group relative py-2 text-[13px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${isActive ? "text-coffee-dark" : "text-coffee-muted hover:text-coffee-dark"}`}
              >
                {({ isActive }) => (
                  <>
                    <span>{t(`navbar.${link.key}`)}</span>
                    <span aria-hidden="true" className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-copper transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <div className="relative flex h-9 w-[82px] items-center rounded-full border border-coffee-dark/10 bg-coffee-surface/70 p-1 shadow-sm">
              <span className={`absolute top-1 h-7 w-[38px] rounded-full bg-coffee-white shadow-sm transition-transform duration-300 ${isAmharic ? "translate-x-[36px]" : "translate-x-0"}`} />

              <button
                type="button"
                onClick={() => changeLanguage("en")}
                aria-label="Switch to English"
                aria-pressed={!isAmharic}
                className={`relative z-10 flex h-7 w-[38px] items-center justify-center rounded-full text-[10px] font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${!isAmharic ? "text-ethiopian-green" : "text-coffee-muted hover:text-coffee-dark"}`}
              >
                EN
              </button>

              <button
                type="button"
                onClick={() => changeLanguage("am")}
                aria-label="Switch to Amharic"
                aria-pressed={isAmharic}
                className={`relative z-10 flex h-7 w-[38px] items-center justify-center rounded-full text-[10px] font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${isAmharic ? "text-ethiopian-green" : "text-coffee-muted hover:text-coffee-dark"}`}
              >
                አማ
              </button>
            </div>

            <NavLink to={ctaPath} className="group inline-flex items-center gap-2 rounded-coffee-md bg-ethiopian-green px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2">
              <span>{t("navbar.exploreMenu")}</span>
              <HiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? t("navbar.closeMenu") : t("navbar.openMenu")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="relative z-[120] flex h-11 w-11 items-center justify-center rounded-full text-coffee-dark transition-colors duration-300 hover:bg-coffee-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-copper lg:hidden"
          >
            {isMenuOpen ? <HiXMark aria-hidden="true" className="text-2xl" /> : <HiBars3 aria-hidden="true" className="text-2xl" />}
          </button>
        </nav>
      </header>

      <div id="mobile-navigation" className={`fixed inset-0 z-[90] bg-coffee-bg transition-all duration-500 lg:hidden ${isMenuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}>
        <div className="flex h-full w-full flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8 sm:pt-32 md:px-12">
          <div className={`mb-8 flex items-baseline transition-all duration-500 sm:mb-10 ${isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"}`}>
            <span className="font-display text-3xl font-semibold tracking-tight text-coffee-dark sm:text-4xl">WUDE</span>
            <span className="ml-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-[10px]">Coffee House</span>
          </div>

          <nav aria-label={t("navbar.mobileNavigation")} className="flex flex-col">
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
                    <span aria-hidden="true" className={`mr-4 min-w-[24px] font-sans text-[10px] font-medium tracking-[0.2em] sm:min-w-[30px] sm:text-xs ${isActive ? "text-copper" : "text-coffee-muted"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={`transition-colors duration-300 ${isActive ? "text-ethiopian-green" : "text-coffee-dark group-hover:text-ethiopian-green"}`}>
                      {t(`navbar.${link.key}`)}
                    </span>

                    <span aria-hidden="true" className={`ml-auto h-2 w-2 shrink-0 rounded-full bg-copper transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className={`mt-auto pt-10 transition-all duration-500 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                {t("navbar.language")}
              </p>

              <div className="relative flex h-10 w-[90px] items-center rounded-full border border-coffee-dark/10 bg-coffee-surface p-1 shadow-sm">
                <span className={`absolute top-1 h-8 w-[42px] rounded-full bg-coffee-white shadow-sm transition-transform duration-300 ${isAmharic ? "translate-x-[42px]" : "translate-x-0"}`} />

                <button
                  type="button"
                  onClick={() => changeLanguage("en")}
                  aria-label="Switch to English"
                  aria-pressed={!isAmharic}
                  className={`relative z-10 flex h-8 w-[42px] items-center justify-center rounded-full text-xs font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${!isAmharic ? "text-ethiopian-green" : "text-coffee-muted"}`}
                >
                  EN
                </button>

                <button
                  type="button"
                  onClick={() => changeLanguage("am")}
                  aria-label="Switch to Amharic"
                  aria-pressed={isAmharic}
                  className={`relative z-10 flex h-8 w-[42px] items-center justify-center rounded-full text-xs font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${isAmharic ? "text-ethiopian-green" : "text-coffee-muted"}`}
                >
                  አማ
                </button>
              </div>
            </div>

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
              {t("navbar.mobileCtaSubtext")}
            </p>

            <NavLink
              to={ctaPath}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="group flex w-full items-center justify-between rounded-coffee-md bg-ethiopian-green px-5 py-4 font-semibold text-white shadow-sm transition-all duration-300 hover:bg-coffee-dark hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:px-6 sm:py-5"
            >
              <span>{t("navbar.exploreMenu")}</span>
              <HiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

Navbar.propTypes = {
  logoSrc: PropTypes.string,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),
  ctaPath: PropTypes.string,
};

export default Navbar;