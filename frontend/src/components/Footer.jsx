import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import { HiArrowUpRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const defaultFooterLinks = [
  {
    key: "explore",
    links: [
      { key: "home", path: "/" },
      { key: "menu", path: "/products" },
      { key: "ourStory", path: "/story" },
      { key: "experience", path: "/experience" },
    ],
  },
  {
    key: "wude",
    links: [
      { key: "visit", path: "/visit" },
      { key: "gallery", path: "/gallery" },
      { key: "contact", path: "/contact" },
    ],
  },
];

const defaultSocialLinks = [
  {
    key: "instagram",
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/wudecoffee27",
  },
  {
    key: "facebook",
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/Bahirdarcoffee",
  },
  {
    key: "tiktok",
    name: "TikTok",
    icon: FaTiktok,
    href: "https://www.tiktok.com/@wudecoffee21",
  },
];

const Footer = ({
  brandName,
  brandSubtitle,
  tagline,
  italicTagline,
  brandDescription,
  aboutText,
  location,
  hours,
  emailAddress = "wudecoffee@gmail.com",
  phoneNumber = "+251 91 119 20891",
  phoneHref = "tel:+2519111920891",
  navigationGroups = defaultFooterLinks,
  socials = defaultSocialLinks,
}) => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const resolvedBrandName = brandName || t("footer.brandName");
  const resolvedBrandSubtitle = brandSubtitle || t("footer.brandSubtitle");
  const resolvedTagline = tagline || t("footer.tagline");
  const resolvedItalicTagline = italicTagline || t("footer.italicTagline");
  const resolvedBrandDescription = brandDescription || t("footer.brandDescription");
  const resolvedAboutText = aboutText || t("footer.aboutText");
  const resolvedLocation = location || t("footer.location");
  const resolvedHours = hours || t("footer.hours");

  return (
    <footer aria-label={t("footer.ariaLabel")} className="bg-coffee-bg text-coffee-dark">
      <section className="border-b border-coffee-dark/10 px-5 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <NavLink to="/" aria-label={t("footer.homeAriaLabel")} className="inline-flex items-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4">
            <span className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {resolvedBrandName}
            </span>

            <span className="ml-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-[10px]">
              {resolvedBrandSubtitle}
            </span>
          </NavLink>

          <h2 className="mx-auto mt-8 max-w-3xl font-display text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            {resolvedTagline}
            <br className="hidden sm:block" />
            <span className="italic text-copper"> {resolvedItalicTagline}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {resolvedBrandDescription}
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-copper" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {t("footer.aboutLabel")}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-7 text-coffee-muted">
              {resolvedAboutText}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.key || social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("footer.socialAriaLabel", { name: social.name })}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee-dark/15 text-coffee-muted transition-all duration-300 hover:border-ethiopian-green hover:bg-ethiopian-green hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <Icon aria-hidden="true" className="text-sm" />
                  </a>
                );
              })}
            </div>
          </div>

          {navigationGroups.map((group) => (
            <div key={group.key || group.title}>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {t(`footer.navigationLinks.${group.key}.title`)}
              </h3>

              <nav aria-label={`${t(`footer.navigationLinks.${group.key}.title`)} links`} className="mt-6 flex flex-col gap-4">
                {group.links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className="group flex w-fit items-center gap-2 text-sm text-coffee-text transition-colors duration-300 hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <span>{t(`footer.navigationLinks.${group.key}.${link.key}`)}</span>

                    <HiArrowUpRight aria-hidden="true" className="text-xs opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}

          <address className="not-italic">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
              {t("footer.visit.title")}
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("footer.visit.location")}
                </span>

                <p className="mt-1 text-sm text-coffee-text">
                  {resolvedLocation}
                </p>
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("footer.visit.hours")}
                </span>

                <p className="mt-1 text-sm text-coffee-text">
                  {resolvedHours}
                </p>
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("footer.visit.phone")}
                </span>

                <a href={phoneHref} className="mt-1 block text-sm text-coffee-text transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper">
                  {phoneNumber}
                </a>
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("footer.visit.email")}
                </span>

                <a href={`mailto:${emailAddress}`} className="mt-1 block text-sm text-coffee-text transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper">
                  {emailAddress}
                </a>
              </div>
            </div>
          </address>
        </div>
      </section>

      <section className="border-t border-coffee-dark/10 px-5 py-5 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[10px] tracking-wide text-coffee-muted">
            {t("footer.copyright", { year })}
          </p>

          <div className="flex items-center gap-5">
            <NavLink to="/privacy" className="text-[10px] text-coffee-muted transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper">
              {t("footer.privacy")}
            </NavLink>

            <NavLink to="/terms" className="text-[10px] text-coffee-muted transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper">
              {t("footer.terms")}
            </NavLink>

            <span aria-hidden="true" className="h-3 w-px bg-coffee-dark/10" />

            <span className="text-[10px] tracking-wide text-coffee-muted">
              {t("footer.footerLocation")}
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
};

Footer.propTypes = {
  brandName: PropTypes.string,
  brandSubtitle: PropTypes.string,
  tagline: PropTypes.string,
  italicTagline: PropTypes.string,
  brandDescription: PropTypes.string,
  aboutText: PropTypes.string,
  location: PropTypes.string,
  hours: PropTypes.string,
  emailAddress: PropTypes.string,
  phoneNumber: PropTypes.string,
  phoneHref: PropTypes.string,
  navigationGroups: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      links: PropTypes.arrayOf(
        PropTypes.shape({
          key: PropTypes.string,
          path: PropTypes.string.isRequired,
        })
      ).isRequired,
    })
  ),
  socials: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
      href: PropTypes.string.isRequired,
    })
  ),
};

export default Footer;