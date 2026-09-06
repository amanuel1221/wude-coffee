import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiMapPin } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const ContactCTA = ({
  eyebrow,
  title,
  italicTitle,
  titleEnding,
  description,
  primaryCtaText,
  primaryCtaPath = "/visit",
  secondaryCtaText,
  secondaryCtaPath = "/menu",
}) => {
  const { t } = useTranslation();

  const translatedEyebrow = eyebrow || t("contactCta.eyebrow");
  const translatedTitle = title || t("contactCta.title");
  const translatedItalicTitle = italicTitle || t("contactCta.italicTitle");
  const translatedTitleEnding = titleEnding || t("contactCta.titleEnding");
  const translatedDescription = description || t("contactCta.description");
  const translatedPrimaryCtaText =
    primaryCtaText || t("contactCta.primaryCtaText");
  const translatedSecondaryCtaText =
    secondaryCtaText || t("contactCta.secondaryCtaText");

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="overflow-hidden bg-coffee-surface px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {translatedEyebrow}
            </span>
          </div>

          <h2
            id="contact-cta-heading"
            className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {translatedTitle}
            <br />
            <span className="italic text-ethiopian-green">
              {translatedItalicTitle}
            </span>
            <br />
            {translatedTitleEnding}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {translatedDescription}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-3 sm:flex-row lg:flex-col"
        >
          <Link
            to={primaryCtaPath}
            aria-label={t("contactCta.primaryCtaAriaLabel")}
            className="group inline-flex min-w-[190px] items-center justify-center gap-2 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <HiMapPin aria-hidden="true" className="text-base" />

            <span>{translatedPrimaryCtaText}</span>

            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to={secondaryCtaPath}
            aria-label={t("contactCta.secondaryCtaAriaLabel")}
            className="group inline-flex min-w-[190px] items-center justify-center gap-2 rounded-coffee-md border border-coffee-dark/15 bg-transparent px-6 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:border-coffee-dark hover:bg-coffee-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <span>{translatedSecondaryCtaText}</span>

            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

ContactCTA.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  titleEnding: PropTypes.string,
  description: PropTypes.string,
  primaryCtaText: PropTypes.string,
  primaryCtaPath: PropTypes.string,
  secondaryCtaText: PropTypes.string,
  secondaryCtaPath: PropTypes.string,
};

export default ContactCTA;