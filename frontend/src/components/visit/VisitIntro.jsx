import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const defaultDetails = [
  { key: "coffee" },
  { key: "people" },
];

const VisitIntro = ({
  imageSrc = "/Visit/1.webp",
  imageAlt,
  badgeTitle,
  badgeSubtitle,
  eyebrow,
  title,
  italicTitle,
  paragraphs,
  details = defaultDetails,
  scrollCueText,
}) => {
  const { t } = useTranslation();

  const translatedImageAlt =
    imageAlt || t("visitIntro.imageAlt");

  const translatedBadgeTitle =
    badgeTitle || t("visitIntro.badgeTitle");

  const translatedBadgeSubtitle =
    badgeSubtitle || t("visitIntro.badgeSubtitle");

  const translatedEyebrow =
    eyebrow || t("visitIntro.eyebrow");

  const translatedTitle =
    title || t("visitIntro.title");

  const translatedItalicTitle =
    italicTitle || t("visitIntro.italicTitle");

  const translatedParagraphs =
    paragraphs || t("visitIntro.paragraphs", {
      returnObjects: true,
    });

  const translatedScrollCue =
    scrollCueText || t("visitIntro.scrollCue");

  return (
    <section
      aria-labelledby="visit-intro-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-xl md:mx-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-coffee-xl sm:aspect-[5/6]">
              <motion.img
                src={imageSrc}
                alt={translatedImageAlt}
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.3,
                  ease: "easeOut",
                }}
                className="h-full w-full object-cover"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"
              />
            </div>

            {(translatedBadgeTitle || translatedBadgeSubtitle) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: 0.4,
                }}
                className="absolute -bottom-5 right-4 rounded-coffee-lg bg-coffee-white px-5 py-4 shadow-coffee-medium sm:right-8"
              >
                {translatedBadgeTitle && (
                  <p className="font-display text-lg italic text-coffee-dark">
                    {translatedBadgeTitle}
                  </p>
                )}

                {translatedBadgeSubtitle && (
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                    {translatedBadgeSubtitle}
                  </p>
                )}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:pl-2 lg:pl-6"
          >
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
              id="visit-intro-heading"
              className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {translatedTitle}
              <br />
              <span className="italic text-copper">
                {translatedItalicTitle}
              </span>
            </h2>

            <div className="mt-7 max-w-lg space-y-5 text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
              {translatedParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="my-8 h-px w-full max-w-md bg-coffee-dark/10"
            />

            {details.length > 0 && (
              <div className="grid max-w-md grid-cols-2 gap-6">
                {details.map((detail, idx) => (
                  <div key={idx}>
                    <span className="block font-display text-2xl text-coffee-dark">
                      {t(
                        `visitIntro.details.${detail.key}.value`
                      )}
                    </span>

                    <span className="mt-1 block text-[10px] uppercase tracking-[0.15em] text-coffee-muted">
                      {t(
                        `visitIntro.details.${detail.key}.label`
                      )}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {translatedScrollCue && (
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-10 hidden items-center gap-2 text-coffee-muted md:flex"
              >
                <HiArrowDown
                  aria-hidden="true"
                  className="text-sm"
                />

                <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
                  {translatedScrollCue}
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

VisitIntro.propTypes = {
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  badgeTitle: PropTypes.string,
  badgeSubtitle: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  paragraphs: PropTypes.arrayOf(PropTypes.string),
  details: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
    })
  ),
  scrollCueText: PropTypes.string,
};

export default VisitIntro;