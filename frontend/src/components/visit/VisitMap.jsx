import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiMapPin, HiArrowTopRightOnSquare } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const VisitMap = ({
  mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31961.973830684638!2d37.39790464144438!3d11.605819079898799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1644cdfd5a659d5d%3A0x196df953191a89e4!2sWude%20Coffee!5e1!3m2!1sen!2sde!4v1787774820051!5m2!1sen!2sde",
  streetAddress = "Your Street Name",
  cityCountry = "Bahir Dar, Ethiopia",
  directionsUrl = "https://www.google.com/maps",
  eyebrow,
  title,
  italicTitle,
  description,
  cardTag,
  cardTitle,
  locationBadgeText,
}) => {
  const { t } = useTranslation();

  const translatedEyebrow =
    eyebrow || t("visitMap.eyebrow");

  const translatedTitle =
    title || t("visitMap.title");

  const translatedItalicTitle =
    italicTitle || t("visitMap.italicTitle");

  const translatedDescription =
    description || t("visitMap.description");

  const translatedCardTag =
    cardTag || t("visitMap.cardTag");

  const translatedCardTitle =
    cardTitle || t("visitMap.cardTitle");

  const translatedLocationBadgeText =
    locationBadgeText || t("visitMap.locationBadgeText");

  return (
    <section
      id="location"
      aria-labelledby="visit-map-heading"
      className="relative overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-copper"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
                {translatedEyebrow}
              </span>
            </div>

            <h2
              id="visit-map-heading"
              className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
            >
              {translatedTitle}
              <span className="italic text-copper">
                {" "}
                {translatedItalicTitle}
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-coffee-muted md:text-right">
            {translatedDescription}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col overflow-hidden rounded-coffee-xl bg-coffee-surface shadow-coffee-soft md:relative md:min-h-[560px] lg:min-h-[620px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 bg-coffee-white p-5 md:absolute md:bottom-8 md:left-8 md:z-20 md:max-w-sm md:rounded-coffee-lg md:p-7 md:shadow-coffee-medium md:backdrop-blur-md"
          >
            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ethiopian-green/10 text-lg text-ethiopian-green"
            >
              <HiMapPin />
            </div>

            <div className="mt-5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
                {translatedCardTag}
              </span>

              <h3 className="mt-2 font-display text-2xl text-coffee-dark">
                {translatedCardTitle}
              </h3>

              <p className="mt-3 text-sm leading-6 text-coffee-muted">
                {streetAddress}
                <br />
                {cityCountry}
              </p>

              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 rounded-coffee-md bg-ethiopian-green px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <span>{t("visitMap.getDirections")}</span>

                  <HiArrowTopRightOnSquare
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>
          </motion.div>

          <iframe
            title={t("visitMap.locationMapTitle", {
              name: translatedCardTag,
            })}
            src={mapEmbedUrl}
            className="order-2 h-[420px] w-full border-0 grayscale-[0.15] md:absolute md:inset-0 md:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {translatedLocationBadgeText && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6 flex items-center justify-center gap-2 text-center text-[10px] uppercase tracking-[0.18em] text-coffee-muted"
          >
            <HiMapPin
              aria-hidden="true"
              className="text-copper"
            />

            <span>{translatedLocationBadgeText}</span>
          </motion.div>
        )}
      </div>
    </section>
  );
};

VisitMap.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  mapEmbedUrl: PropTypes.string,
  cardTag: PropTypes.string,
  cardTitle: PropTypes.string,
  streetAddress: PropTypes.string,
  cityCountry: PropTypes.string,
  directionsUrl: PropTypes.string,
  locationBadgeText: PropTypes.string,
};

export default VisitMap;