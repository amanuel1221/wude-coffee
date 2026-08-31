import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight, HiMapPin, HiClock, HiPhone } from "react-icons/hi2";
import { NavLink } from "react-router-dom";
import SectionEdge from "./SectionEdge";

const VisitWude = ({ edgeVariant = "torn", showEdge = true }) => {
  return (
    <section
      aria-labelledby="visit-wude-heading"
      itemScope
      itemType="https://schema.org/CafeOrCoffeeShop"
      className="relative overflow-hidden bg-coffee-dark px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      {/* Decorative glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-ethiopian-green/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* --------------------------------
            Header
        -------------------------------- */}

        <motion.header
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 text-center md:mb-20"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-warm-gold"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:text-xs">
              Visit Wude
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-warm-gold"
            />
          </div>

          <h2
            id="visit-wude-heading"
            className="font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Your table is
            <br />

            <span className="italic text-warm-gold">
              waiting at Wude.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            Come for Ethiopian coffee. Stay for the conversation.
          </p>
        </motion.header>

        {/* --------------------------------
            Main Visit Card
        -------------------------------- */}

        <div className="grid grid-cols-1 overflow-hidden rounded-coffee-lg bg-coffee-surface lg:grid-cols-[1.15fr_0.85fr]">

          {/* --------------------------------
              Image
          -------------------------------- */}

          <motion.figure
            initial={{
              opacity: 0,
              scale: 1.03,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-h-[420px] overflow-hidden md:min-h-[520px] lg:min-h-[600px]"
          >
            {/* Slow moving image */}

            <motion.img
              src="/Story/coffee-house.webp"
              alt="Warm interior of Wude Coffee House in Bahir Dar"
              itemProp="image"
              loading="lazy"
              decoding="async"
              initial={{
                scale: 1.08,
                y: "0%",
              }}
              whileInView={{
                scale: 1,
                y: "-2%",
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 8,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.04,
              }}
              className="absolute inset-0 h-[104%] w-full object-cover"
            />

            {/* Slow continuous movement */}

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              animate={{
                scale: [1, 1.015, 1],
                x: ["0%", "0.5%", "0%"],
                y: ["0%", "-0.5%", "0%"],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />

            {/* Image overlay */}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            />

            {/* Image caption */}

            <figcaption className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">
                WUDE COFFEE HOUSE
              </span>

              <p
                itemProp="name"
                className="mt-2 font-display text-2xl text-white sm:text-3xl"
              >
                Coffee. People. Moments.
              </p>
            </figcaption>
          </motion.figure>

          {/* --------------------------------
              Information
          -------------------------------- */}

          <motion.address
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-center px-6 py-12 not-italic sm:px-10 sm:py-14 md:px-14 md:py-16"
          >
            {/* --------------------------------
                Location
            -------------------------------- */}

            <div className="flex gap-4">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold"
              >
                <HiMapPin className="text-lg" />
              </div>

              <div
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Find Wude
                </span>

                <p
                  itemProp="addressLocality"
                  className="mt-2 font-display text-xl text-coffee-dark"
                >
                  Bahir Dar, Ethiopia
                </p>

                <p
                  itemProp="streetAddress"
                  className="mt-1 text-sm leading-6 text-coffee-muted"
                >
                  Addis Ababa Street, Near Lake Tana Promenade
                </p>
              </div>
            </div>

            {/* Divider */}

            <div
              aria-hidden="true"
              className="my-8 h-px bg-coffee-dark/10"
            />

            {/* --------------------------------
                Opening Hours
            -------------------------------- */}

            <div className="flex gap-4">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold"
              >
                <HiClock className="text-lg" />
              </div>

              <div className="flex-1">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Opening Hours
                </span>

                <div className="mt-2 space-y-1 text-sm text-coffee-text">
                  <div className="flex justify-between gap-6">
                    <span>Mon — Fri</span>

                    <time
                      itemProp="openingHours"
                      dateTime="Mo-Fr 08:00-21:00"
                      className="font-medium"
                    >
                      8:00 — 21:00
                    </time>
                  </div>

                  <div className="flex justify-between gap-6">
                    <span>Sat — Sun</span>

                    <time
                      itemProp="openingHours"
                      dateTime="Sa-Su 08:00-22:00"
                      className="font-medium"
                    >
                      8:00 — 22:00
                    </time>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}

            <div
              aria-hidden="true"
              className="my-8 h-px bg-coffee-dark/10"
            />

            {/* --------------------------------
                Contact
            -------------------------------- */}

            <div className="flex gap-4">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold"
              >
                <HiPhone className="text-lg" />
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  Call Wude
                </span>

                <a
                  href="tel:+251911000000"
                  itemProp="telephone"
                  aria-label="Call Wude Coffee House"
                  className="mt-2 block font-display text-xl text-coffee-dark transition-colors hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper"
                >
                  +251 91 100 0000
                </a>
              </div>
            </div>

            {/* --------------------------------
                Buttons
            -------------------------------- */}

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to Wude Coffee House"
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-coffee-md bg-coffee-dark px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee hover:shadow-coffee-soft focus:outline-none focus:ring-2 focus:ring-warm-gold"
              >
                <span>Get Directions</span>

                <HiArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <NavLink
                to="/visit"
                aria-label="Learn more about visiting Wude Coffee House"
                className="inline-flex flex-1 items-center justify-center rounded-coffee-md border border-coffee-dark/15 px-5 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:border-coffee-dark hover:bg-coffee-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-coffee-dark"
              >
                Visit Us
              </NavLink>
            </div>
          </motion.address>
        </div>
      </div>

      {/* --------------------------------
          Section Edge
      -------------------------------- */}

      {showEdge && (
        <SectionEdge
          variant={edgeVariant}
          color="fill-coffee-surface"
          position="bottom"
        />
      )}
    </section>
  );
};

VisitWude.propTypes = {
  edgeVariant: PropTypes.oneOf([
    "soft",
    "torn",
    "wave",
    "folds",
  ]),
  showEdge: PropTypes.bool,
};

export default VisitWude;