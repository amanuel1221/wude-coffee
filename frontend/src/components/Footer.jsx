import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import { HiArrowUpRight } from "react-icons/hi2";

const defaultFooterLinks = [
  {
    title: "Explore",
    links: [
      { name: "Home", path: "/" },
      { name: "Menu", path: "/menu" },
      { name: "Our Story", path: "/story" },
      { name: "Experience", path: "/experience" },
    ],
  },
  {
    title: "Discover",
    links: [
      { name: "Visit Wude", path: "/visit" },
      { name: "Contact", path: "/contact" },
      { name: "Gallery", path: "/gallery" },
    ],
  },
];

const defaultSocialLinks = [
  { name: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { name: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
  { name: "TikTok", icon: FaTiktok, href: "https://tiktok.com" },
];

const Footer = ({
  brandName = "WUDE",
  brandSubtitle = "Coffee",
  tagline = "Coffee moments",
  italicTagline = "made slowly.",
  brandDescription = "A modern Ethiopian coffee house where tradition, craftsmanship, and meaningful conversations meet in every cup.",
  aboutText = "Inspired by Ethiopia's legendary coffee culture, Wude creates spaces for connection, comfort, and unforgettable coffee experiences.",
  location = "Bahir Dar, Ethiopia",
  hours = "Everyday · 8:00 - 21:00",
  phoneNumber = "+251 00 000 0000",
  phoneHref = "tel:+251000000000",
  navigationGroups = defaultFooterLinks,
  socials = defaultSocialLinks,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Site Footer" className="bg-coffee-bg text-coffee-dark">
      {/* Brand Section */}
      <section className="border-b border-coffee-dark/10 px-5 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <NavLink
            to="/"
            aria-label={`${brandName} ${brandSubtitle} Home`}
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4"
          >
            <span className="font-display text-4xl font-semibold tracking-tight">
              {brandName}
            </span>
            <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-copper">
              {brandSubtitle}
            </span>
          </NavLink>

          <h2 className="mx-auto mt-8 max-w-3xl font-display text-3xl leading-tight sm:text-4xl md:text-5xl">
            {tagline}
            <span className="italic text-copper"> {italicTagline}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-coffee-muted">
            {brandDescription}
          </p>
        </div>
      </section>

      {/* Main Footer Links & Info */}
      <section className="px-5 py-14 sm:px-6 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* About & Socials */}
          <div>
            <p className="max-w-sm text-sm leading-7 text-coffee-muted">
              {aboutText}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee-dark/15 text-coffee-muted transition-all duration-300 hover:border-ethiopian-green hover:bg-ethiopian-green hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <Icon aria-hidden="true" className="text-sm" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Link Groups */}
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {group.title}
              </h3>

              <nav aria-label={`${group.title} links`} className="mt-6 flex flex-col gap-4">
                {group.links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className="group flex w-fit items-center gap-2 text-sm text-coffee-text transition-colors duration-300 hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <span>{link.name}</span>
                    <HiArrowUpRight
                      aria-hidden="true"
                      className="text-xs opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}

          {/* Location & Contact Information */}
          <address className="not-italic">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
              Visit Wude
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-coffee-muted">
                  Location
                </span>
                <p className="mt-1 text-sm">{location}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-coffee-muted">
                  Hours
                </span>
                <p className="mt-1 text-sm">{hours}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-coffee-muted">
                  Phone
                </span>
                <a
                  href={phoneHref}
                  className="mt-1 block text-sm hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  {phoneNumber}
                </a>
              </div>
            </div>
          </address>
        </div>
      </section>

      {/* Copyright & Legal Bar */}
      <section className="border-t border-coffee-dark/10 px-5 py-5 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[10px] tracking-wide text-coffee-muted">
            © {year} {brandName} Coffee. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <NavLink
              to="/privacy"
              className="text-[10px] text-coffee-muted hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Privacy
            </NavLink>
            <NavLink
              to="/terms"
              className="text-[10px] text-coffee-muted hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Terms
            </NavLink>
            <span className="text-[10px] text-coffee-muted/70">Ethiopia</span>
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
  phoneNumber: PropTypes.string,
  phoneHref: PropTypes.string,
  navigationGroups: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      links: PropTypes.arrayOf(
        PropTypes.shape({
          name: PropTypes.string.isRequired,
          path: PropTypes.string.isRequired,
        })
      ).isRequired,
    })
  ),
  socials: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
      href: PropTypes.string.isRequired,
    })
  ),
};

export default Footer;