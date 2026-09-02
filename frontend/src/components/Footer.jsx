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
    title: "Wude",
    links: [
      { name: "Visit Us", path: "/visit" },
      { name: "Gallery", path: "/gallery" },
      { name: "Contact", path: "/contact" },
    ],
  },
];

const defaultSocialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/wudecoffee27",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/Bahirdarcoffee",
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    href: "https://www.tiktok.com/@wudecoffee21",
  },
];

const Footer = ({
  brandName = "WUDE",
  brandSubtitle = "COFFEE HOUSE",
  tagline = "Coffee, culture,",
  italicTagline = "and connection.",
  brandDescription =
    "A coffee house rooted in Ethiopian tradition, crafted for good coffee and meaningful moments.",
  aboutText =
    "Wude Coffee House brings Ethiopian coffee culture into a warm, modern space made for gathering, slowing down, and sharing time.",
  location = "Bahir Dar, Ethiopia",
  hours = "Everyday · 8:00 — 21:00",
  emailAddress="wudecoffee@gmail.com",
  phoneNumber = "+251 00 000 0000",
  phoneHref = "tel:+251000000000",
  navigationGroups = defaultFooterLinks,
  socials = defaultSocialLinks,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="Wude Coffee House footer"
      className="bg-coffee-bg text-coffee-dark"
    >
  
      <section className="border-b border-coffee-dark/10 px-5 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          {/* Brand */}
          <NavLink
            to="/"
            aria-label="Wude Coffee House home"
            className="inline-flex items-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4"
          >
            <span className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {brandName}
            </span>

            <span className="ml-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-[10px]">
              {brandSubtitle}
            </span>
          </NavLink>

          <h2 className="mx-auto mt-8 max-w-3xl font-display text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            {tagline}
            <br className="hidden sm:block" />
            <span className="italic text-copper">
              {" "}
              {italicTagline}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {brandDescription}
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-copper"
              />

              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                Wude Coffee House
              </span>
            </div>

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
                    aria-label={`Wude Coffee House on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee-dark/15 text-coffee-muted transition-all duration-300 hover:border-ethiopian-green hover:bg-ethiopian-green hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-sm"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {navigationGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {group.title}
              </h3>

              <nav
                aria-label={`${group.title} links`}
                className="mt-6 flex flex-col gap-4"
              >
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

          <address className="not-italic">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
              Visit Wude
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Location
                </span>

                <p className="mt-1 text-sm text-coffee-text">
                  {location}
                </p>
              </div>

           
              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Hours
                </span>

                <p className="mt-1 text-sm text-coffee-text">
                  {hours}
                </p>
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Phone
                </span>

                <a
                  href={phoneHref}
                  className="mt-1 block text-sm text-coffee-text transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  {phoneNumber}
                </a>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
  Email
</span>

<a
  href={`mailto:${emailAddress}`}
  className="mt-1 block text-sm text-coffee-text transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
>
  {emailAddress}
</a>
              </div>
            </div>
          </address>
        </div>
      </section>

      <section className="border-t border-coffee-dark/10 px-5 py-5 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright */}
          <p className="text-[10px] tracking-wide text-coffee-muted">
            © {year} Wude Coffee House. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <NavLink
              to="/privacy"
              className="text-[10px] text-coffee-muted transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Privacy
            </NavLink>

            <NavLink
              to="/terms"
              className="text-[10px] text-coffee-muted transition-colors hover:text-ethiopian-green focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Terms
            </NavLink>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-coffee-dark/10"
            />

            <span className="text-[10px] tracking-wide text-coffee-muted">
              Bahir Dar · Ethiopia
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