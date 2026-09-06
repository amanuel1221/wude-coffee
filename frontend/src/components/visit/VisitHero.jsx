import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiMapPin, HiChevronDown } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const VisitHero = ({
  backgroundImage = "/Visit/coffee-house.webp",
  imageAlt,
  eyebrow,
  title,
  italicTitle,
  description,
  primaryAction = {
    href: "#location",
  },
  secondaryAction = {
    to: "/menu",
  },
  locationBadgeText,
}) => {
  const { t } = useTranslation();

  const translatedImageAlt =
    imageAlt || t("visitHero.imageAlt");

  const translatedEyebrow =
    eyebrow || t("visitHero.eyebrow");

  const translatedTitle =
    title || t("visitHero.title");

  const translatedItalicTitle =
    italicTitle || t("visitHero.italicTitle");

  const translatedDescription =
    description || t("visitHero.description");

  const translatedLocationBadgeText =
    locationBadgeText || t("visitHero.locationBadgeText");

  return (
    <section
      aria-labelledby="visit-hero-heading"
      className="relative min-h-[78vh] overflow-hidden bg-coffee-dark pt-20 sm:min-h-[80vh] md:pt-24 lg:min-h-[84vh]"
    >
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={backgroundImage}
          alt={translatedImageAlt}
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col items-center justify-center px-5 pb-20 pt-24 text-center sm:min-h-[80vh] sm:px-6 md:min-h-[80vh] md:px-8 lg:min-h-[84vh] lg:items-start lg:px-10 lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5 flex items-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
            {translatedEyebrow}
          </span>

          <span
            aria-hidden="true"
            className="h-px w-8 bg-warm-gold lg:hidden"
          />
        </motion.div>

        <motion.h1
          id="visit-hero-heading"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {translatedTitle}
          <br />
          <span className="italic text-warm-gold">
            {translatedItalicTitle}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
        >
          {translatedDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:items-start"
        >
          {primaryAction && (
            <a
              href={primaryAction.href}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-warm-gold focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
            >
              <HiMapPin aria-hidden="true" className="text-base" />

              <span>{t("visitHero.primaryAction")}</span>

              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          )}

          {secondaryAction && (
            <Link
              to={secondaryAction.to}
              className="inline-flex w-full items-center justify-center rounded-coffee-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
            >
              {t("visitHero.secondaryAction")}
            </Link>
          )}
        </motion.div>

        {translatedLocationBadgeText && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-white/60 lg:left-auto lg:right-10 lg:translate-x-0"
          >
            <HiMapPin
              aria-hidden="true"
              className="text-sm text-warm-gold"
            />

            <span className="text-[9px] uppercase tracking-[0.25em]">
              {translatedLocationBadgeText}
            </span>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 lg:flex"
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">
            {t("visitHero.scroll")}
          </span>

          <HiChevronDown
            aria-hidden="true"
            className="animate-bounce"
          />
        </motion.div>
      </div>
    </section>
  );
};

VisitHero.propTypes = {
  backgroundImage: PropTypes.string,
  imageAlt: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  primaryAction: PropTypes.shape({
    href: PropTypes.string.isRequired,
  }),
  secondaryAction: PropTypes.shape({
    to: PropTypes.string.isRequired,
  }),
  locationBadgeText: PropTypes.string,
};

export default VisitHero;