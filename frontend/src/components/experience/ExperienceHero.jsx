import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const ExperienceHero = ({
  title,
  subtitle,
  description,
  imageSrc = "/Experiance/1.webp",
  imageAlt,
}) => {
  const { t } = useTranslation();

  const translatedTitle = title || t("experienceHero.title");
  const translatedSubtitle = subtitle || t("experienceHero.subtitle");
  const translatedDescription =
    description || t("experienceHero.description");
  const translatedImageAlt = imageAlt || t("experienceHero.imageAlt");

  return (
    <section
      aria-labelledby="experience-hero-heading"
      className="relative min-h-[78vh] overflow-hidden bg-coffee-dark pt-20 sm:min-h-[80vh] md:pt-24 lg:min-h-[88vh]"
    >
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={imageSrc}
          alt={translatedImageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
      />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col items-center justify-center px-5 pb-20 text-center sm:min-h-[80vh] sm:px-6 md:px-8 lg:min-h-[88vh] lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5 flex items-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
            {t("experienceHero.eyebrow")}
          </span>

          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
        </motion.div>

        <motion.h1
          id="experience-hero-heading"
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
            {translatedSubtitle}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
        >
          {translatedDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/50">
              {t("experienceHero.discover")}
            </span>

            <HiArrowDown
              aria-hidden="true"
              className="animate-bounce text-sm text-white/60"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceHero.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  description: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
};

export default ExperienceHero;