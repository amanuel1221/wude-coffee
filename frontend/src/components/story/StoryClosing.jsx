import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const StoryClosing = ({
  eyebrow = "Your next moment",
  title = "Come for a cup.",
  italicTitle = "Stay for the story.",
  description = "Whether it's your first visit or another familiar morning, there's always a seat waiting at Wude.",
  primaryCtaText = "Explore the Menu",
  primaryCtaPath = "/menu",
  secondaryCtaText = "Visit Wude",
  secondaryCtaPath = "/visit",
}) => {
  return (
    <section
      aria-labelledby="story-closing-heading"
      className="relative overflow-hidden bg-coffee-dark px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-36 lg:px-10 lg:py-44"
    >
      {/* Decorative Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-copper/10 blur-3xl"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:text-xs">
            {eyebrow}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
        </motion.div>

        {/* Section Heading */}
        <motion.h2
          id="story-closing-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {title}
          <br />
          <span className="italic text-warm-gold">{italicTitle}</span>
        </motion.h2>

        {/* Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8"
        >
          {description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            to={primaryCtaPath}
            aria-label={`${primaryCtaText} - Browse menu offerings`}
            className="group inline-flex w-full items-center justify-center gap-3 rounded-coffee-md bg-warm-gold px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-copper hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
          >
            <span>{primaryCtaText}</span>
            <HiArrowRight
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to={secondaryCtaPath}
            aria-label={`${secondaryCtaText} - Find location and opening hours`}
            className="inline-flex w-full items-center justify-center rounded-coffee-md border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
          >
            {secondaryCtaText}
          </Link>
        </motion.div>

        {/* Brand Signature */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 md:mt-20"
        >
          <div
            aria-hidden="true"
            className="mx-auto h-px w-16 bg-white/15"
          />

          <p className="mt-5 font-display text-lg italic text-white/40 sm:text-xl">
            Wude Coffee
          </p>

          <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/25">
            Coffee · Culture · Connection
          </p>
        </motion.footer>
      </div>
    </section>
  );
};

StoryClosing.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  primaryCtaText: PropTypes.string,
  primaryCtaPath: PropTypes.string,
  secondaryCtaText: PropTypes.string,
  secondaryCtaPath: PropTypes.string,
};

export default StoryClosing;