import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi2";

const StoryHero = ({
  eyebrow = "Our Story",
  title = "Rooted in",
  italicTitle = "something deeper.",
  description = "Wude is a place built around coffee, culture, connection, and the simple belief that some moments are worth slowing down for.",
  imageSrc = "/Story/1.webp",
  imageAlt = "Wude Coffee House interior atmosphere",
}) => {
  return (
    <section
      aria-labelledby="story-hero-heading"
      className="relative min-h-[72vh] overflow-hidden bg-coffee-dark pt-20 sm:min-h-[75vh] md:min-h-[78vh] md:pt-24 lg:min-h-[82vh]"
    >
      {/* Background Image Container */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          scale: { duration: 8, ease: "linear" },
          opacity: { duration: 1.2, ease: "easeOut" },
        }}
        className="absolute inset-0"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Decorative Overlay Gradients */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl flex-col items-center justify-center px-5 pb-20 text-center sm:min-h-[75vh] sm:px-6 md:min-h-[78vh] md:px-8 lg:min-h-[82vh] lg:items-start lg:justify-center lg:px-10 lg:text-left">
        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
            {eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-warm-gold lg:hidden"
          />
        </motion.div>

        {/* Heading */}
        <motion.h1
          id="story-hero-heading"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-4xl font-display text-5xl leading-[0.94] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {title}
          <br />
          <span className="italic text-warm-gold">{italicTitle}</span>
        </motion.h1>

        {/* Subtitle / Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:max-w-xl"
        >
          {description}
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 lg:left-auto lg:right-10 lg:translate-x-0"
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">
            {eyebrow}
          </span>
          <HiArrowDown
            aria-hidden="true"
            className="animate-bounce text-sm text-white/60"
          />
        </motion.div>
      </div>

      {/* Subtle Bottom Border Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-white/10"
      />
    </section>
  );
};

StoryHero.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
};

export default StoryHero;