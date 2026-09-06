import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight, HiMapPin, HiClock, HiPhone } from "react-icons/hi2";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SectionEdge from "./SectionEdge";

const VisitWude = ({ edgeVariant = "torn", showEdge = true }) => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="visit-wude-heading"
      itemScope
      itemType="https://schema.org/CafeOrCoffeeShop"
      className="relative overflow-hidden bg-coffee-dark px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-ethiopian-green/20 blur-3xl" />

      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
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
            <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:text-xs">
              {t("visitWude.eyebrow")}
            </span>

            <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
          </div>

          <h2
            id="visit-wude-heading"
            className="font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {t("visitWude.title")}
            <br />

            <span className="italic text-warm-gold">
              {t("visitWude.titleSecondLine")}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            {t("visitWude.description")}
          </p>
        </motion.header>

        <div className="grid grid-cols-1 overflow-hidden rounded-coffee-lg bg-coffee-surface lg:grid-cols-[1.15fr_0.85fr]">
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
            <motion.img
              src="/Story/coffee-house.webp"
              alt={t("visitWude.imageAlt")}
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

            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <figcaption className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">
                {t("visitWude.imageLabel")}
              </span>

              <p itemProp="name" className="mt-2 font-display text-2xl text-white sm:text-3xl">
                {t("visitWude.imageCaption")}
              </p>
            </figcaption>
          </motion.figure>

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
            <div className="flex gap-4">
              <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold">
                <HiMapPin className="text-lg" />
              </div>

              <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("visitWude.findWude")}
                </span>

                <p itemProp="addressLocality" className="mt-2 font-display text-xl text-coffee-dark">
                  {t("visitWude.location")}
                </p>

                <p itemProp="streetAddress" className="mt-1 text-sm leading-6 text-coffee-muted">
                  {t("visitWude.address")}
                </p>
              </div>
            </div>

            <div aria-hidden="true" className="my-8 h-px bg-coffee-dark/10" />

            <div className="flex gap-4">
              <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold">
                <HiClock className="text-lg" />
              </div>

              <div className="flex-1">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("visitWude.openingHours")}
                </span>

                <div className="mt-2 space-y-1 text-sm text-coffee-text">
                  <div className="flex justify-between gap-6">
                    <span>{t("visitWude.weekdays")}</span>

                    <time itemProp="openingHours" dateTime="Mo-Fr 08:00-21:00" className="font-medium">
                      {t("visitWude.weekdaysHours")}
                    </time>
                  </div>

                  <div className="flex justify-between gap-6">
                    <span>{t("visitWude.weekend")}</span>

                    <time itemProp="openingHours" dateTime="Sa-Su 08:00-22:00" className="font-medium">
                      {t("visitWude.weekendHours")}
                    </time>
                  </div>
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="my-8 h-px bg-coffee-dark/10" />

            <div className="flex gap-4">
              <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coffee-dark text-warm-gold">
                <HiPhone className="text-lg" />
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {t("visitWude.callWude")}
                </span>

                <a
                  href="tel:+251911000000"
                  itemProp="telephone"
                  aria-label={t("visitWude.callAriaLabel")}
                  className="mt-2 block font-display text-xl text-coffee-dark transition-colors hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper"
                >
                  +251 91 100 0000
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("visitWude.directionsAriaLabel")}
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-coffee-md bg-coffee-dark px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee hover:shadow-coffee-soft focus:outline-none focus:ring-2 focus:ring-warm-gold"
              >
                <span>{t("visitWude.getDirections")}</span>

                <HiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <NavLink
                to="/visit"
                aria-label={t("visitWude.visitAriaLabel")}
                className="inline-flex flex-1 items-center justify-center rounded-coffee-md border border-coffee-dark/15 px-5 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:border-coffee-dark hover:bg-coffee-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-coffee-dark"
              >
                {t("visitWude.visitUs")}
              </NavLink>
            </div>
          </motion.address>
        </div>
      </div>

      {showEdge && (
        <SectionEdge variant={edgeVariant} color="fill-coffee-surface" position="bottom" />
      )}
    </section>
  );
};

VisitWude.propTypes = {
  edgeVariant: PropTypes.oneOf(["soft", "torn", "wave", "folds"]),
  showEdge: PropTypes.bool,
};

export default VisitWude;