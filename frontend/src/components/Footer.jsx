import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import { HiArrowUpRight } from "react-icons/hi2";

const footerLinks = [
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
      { name: "Gallery", path: "/gallery" },
      { name: "Visit Wude", path: "/visit" },
      { name: "Contact", path: "/contact" },
    ],
  },
];

const socialLinks = [
  { name: "Follow Wude Coffee on Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { name: "Follow Wude Coffee on Facebook", icon: FaFacebookF, href: "https://facebook.com" },
  { name: "Follow Wude Coffee on TikTok", icon: FaTiktok, href: "https://tiktok.com" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-labelledby="footer-brand-heading"
      itemScope
      itemType="https://schema.org/CafeOrCoffeeShop"
      className="bg-coffee-bg text-coffee-dark"
    >
      <div className="border-b border-coffee-dark/10 px-5 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <NavLink
            to="/"
            aria-label="Wude Coffee Home"
            className="inline-flex items-baseline focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <span
              itemProp="name"
              className="font-display text-3xl font-semibold tracking-tight text-coffee-dark"
            >
              WUDE
            </span>
            <span className="ml-1.5 text-[9px] font-medium uppercase tracking-[0.25em] text-copper">
              Coffee
            </span>
          </NavLink>

          <p
            id="footer-brand-heading"
            className="mx-auto mt-6 max-w-3xl font-display text-3xl leading-tight text-coffee-dark sm:text-4xl md:text-5xl"
          >
            Coffee made for
            <span className="italic text-copper"> slow moments.</span>
          </p>
        </div>
      </div>

      <div className="px-5 py-14 sm:px-6 sm:py-16 md:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-16">
          <div>
            <p
              itemProp="description"
              className="max-w-sm text-sm leading-7 text-coffee-muted"
            >
              A modern coffee house inspired by Ethiopia&apos;s rich coffee culture.
              A place for good coffee, meaningful conversations, and moments
              worth slowing down for.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-coffee-dark/15 text-coffee-muted transition-all duration-300 hover:border-coffee hover:bg-coffee hover:text-coffee-white focus:outline-none focus:ring-2 focus:ring-copper"
                  >
                    <Icon aria-hidden="true" className="text-xs" />
                  </a>
                );
              })}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {group.title}
              </h2>

              <nav aria-label={`${group.title} navigation`} className="mt-5 flex flex-col gap-3">
                {group.links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className="group flex w-fit items-center gap-1.5 text-sm text-coffee-text transition-colors duration-300 hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper"
                  >
                    <span>{link.name}</span>
                    <HiArrowUpRight
                      aria-hidden="true"
                      className="text-xs opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}

          <address className="not-italic">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
              Come Visit
            </h2>

            <div className="mt-5 space-y-4">
              <div
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
                  Location
                </span>
                <p itemProp="addressLocality" className="mt-1 text-sm text-coffee-text">
                  Bahir Dar, Ethiopia
                </p>
              </div>

              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
                  Opening Hours
                </span>
                <time
                  itemProp="openingHours"
                  dateTime="Mo-Su 08:00-21:00"
                  className="mt-1 block text-sm text-coffee-text"
                >
                  Every day · 8:00 — 21:00
                </time>
              </div>

              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
                  Phone
                </span>
                <a
                  href="tel:+251000000000"
                  itemProp="telephone"
                  aria-label="Call Wude Coffee at +251 00 000 0000"
                  className="mt-1 block text-sm text-coffee-text transition-colors hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper"
                >
                  +251 00 000 0000
                </a>
              </div>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-coffee-dark/10 px-5 py-5 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[10px] tracking-wide text-coffee-muted">
            © {currentYear} Wude Coffee. All rights reserved.
          </p>

          <nav aria-label="Legal navigation" className="flex items-center gap-5">
            <NavLink
              to="/privacy"
              className="text-[10px] text-coffee-muted transition-colors hover:text-coffee focus:outline-none focus:ring-2 focus:ring-copper"
            >
              Privacy Policy
            </NavLink>

            <NavLink
              to="/terms"
              className="text-[10px] text-coffee-muted transition-colors hover:text-coffee focus:outline-none focus:ring-2 focus:ring-copper"
            >
              Terms of Service
            </NavLink>

            <span className="text-[10px] text-coffee-muted/60">
              Ethiopia
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;