import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiEnvelope } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const ContactHero = ({
  title,
  italicTitle,
  description,
  icon = <HiEnvelope />,
}) => {
  const { t } = useTranslation();

  const translatedTitle = title ?? t("contactHero.title");
  const translatedItalicTitle =
    italicTitle ?? t("contactHero.italicTitle");
  const translatedDescription =
    description ?? t("contactHero.description");

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden bg-[#213826] px-5 pt-32 pb-24 sm:px-6 sm:pt-36 sm:pb-28 md:px-8 md:pt-40 md:pb-32 lg:px-10 lg:pt-44 lg:pb-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-48 h-[32rem] w-[32rem] rounded-full border border-warm-gold/10"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
            {t("contactHero.eyebrow")}
          </span>

          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          aria-hidden="true"
          className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-ethiopian-green/20 text-xl text-warm-gold"
        >
          {icon}
        </motion.div>

        <motion.h1
          id="contact-hero-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {translatedTitle}
          <br />
          <span className="italic text-warm-gold">
            {translatedItalicTitle}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8"
        >
          {translatedDescription}
        </motion.p>
      </div>
    </section>
  );
};

ContactHero.propTypes = {
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.node,
};

export default ContactHero;