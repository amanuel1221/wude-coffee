import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const defaultPillars = [
  { number: "01", key: "origin" },
  { number: "02", key: "craft" },
  { number: "03", key: "character" },
];

const StoryOrigin = ({
  eyebrow,
  title,
  italicTitle,
  description,
  imageSrc = "/Story/2.webp",
  imageAlt,
  imageBadge,
  pillars = defaultPillars,
  ctaText,
  ctaPath = "/menu",
}) => {
  const { t } = useTranslation();

  const translatedEyebrow = eyebrow || t("storyOrigin.eyebrow");
  const translatedTitle = title || t("storyOrigin.title");
  const translatedItalicTitle = italicTitle || t("storyOrigin.italicTitle");
  const translatedDescription = description || t("storyOrigin.description");
  const translatedImageAlt = imageAlt || t("storyOrigin.imageAlt");
  const translatedImageBadge = imageBadge || t("storyOrigin.imageBadge");
  const translatedCtaText = ctaText || t("storyOrigin.ctaText");

  return (
    <section aria-labelledby="story-origin-heading" className="relative overflow-hidden bg-coffee-dark px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="relative min-h-[620px] overflow-hidden rounded-coffee-xl sm:min-h-[680px] lg:min-h-[720px]">
          <motion.div initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.4, ease: "easeOut" }} className="absolute inset-0">
            <img src={imageSrc} alt={translatedImageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </motion.div>

          <div aria-hidden="true" className="absolute inset-0 bg-black/25" />

          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

          <div className="relative z-10 flex min-h-[620px] flex-col justify-end p-6 sm:min-h-[680px] sm:p-8 md:p-10 lg:min-h-[720px] lg:p-14">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
                  {translatedEyebrow}
                </span>
              </div>

              <h2 id="story-origin-heading" className="max-w-xl font-display text-4xl leading-[1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {translatedTitle}
                <br />
                <span className="italic text-warm-gold">{translatedItalicTitle}</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                {translatedDescription}
              </p>

              <div className="mt-8 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
                {pillars.map((pillar, index) => (
                  <div key={pillar.key || index}>
                    <span className="block font-display text-2xl text-white sm:text-3xl">
                      {pillar.number}
                    </span>

                    <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-white/50">
                      {pillar.key ? t(`storyOrigin.pillars.${pillar.key}`) : pillar.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Link to={ctaPath} aria-label={t("storyOrigin.ctaAriaLabel")} className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors duration-300 hover:text-warm-gold focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark">
                  <span>{translatedCtaText}</span>

                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-warm-gold group-hover:bg-warm-gold group-hover:text-white">
                    <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: -15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }} className="absolute right-5 top-5 z-20 sm:right-8 sm:top-8 lg:right-10 lg:top-10">
            <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
              {translatedImageBadge}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

StoryOrigin.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  imageBadge: PropTypes.string,
  pillars: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      key: PropTypes.string,
      label: PropTypes.string,
    })
  ),
  ctaText: PropTypes.string,
  ctaPath: PropTypes.string,
};

export default StoryOrigin;