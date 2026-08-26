import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowDown, HiArrowRight } from "react-icons/hi2";

const MenuHero = ({ primaryCtaPath = "#drinks" }) => {
  return (
    <section
      aria-labelledby="menu-hero-heading"
      className="relative min-h-[68vh] overflow-hidden bg-coffee-dark pt-20 sm:min-h-[70vh] md:min-h-[72vh] md:pt-24 lg:min-h-[76vh]"
    >
      {/* BACKGROUND IMAGE */}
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
          src="/Menu/1.webp"
          alt="Coffee and food presentation at Wude Coffee House"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* OVERLAYS */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(181,138,69,0.08),transparent_55%)]"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-7xl flex-col items-center justify-center px-5 pb-20 pt-10 text-center sm:min-h-[70vh] sm:px-6 md:min-h-[72vh] md:px-8 lg:min-h-[76vh] lg:items-start lg:justify-center lg:px-10 lg:pb-10 lg:text-left">
        {/* EYEBROW */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-xs">
            The Wude Menu
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-warm-gold lg:hidden"
          />
        </motion.div>

        {/* HEADING */}
        <motion.h1
          id="menu-hero-heading"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-5xl leading-[0.94] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Something good
          <br />
          <span className="italic text-warm-gold">is waiting.</span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:max-w-xl"
        >
          From carefully prepared Ethiopian coffee to comforting breakfast and
          house favorites, discover something made for your moment.
        </motion.p>

        {/* CTA BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex items-center justify-center lg:justify-start"
        >
          <a
            href={primaryCtaPath}
            aria-label="Explore the drinks menu section"
            className="group inline-flex items-center gap-3 rounded-coffee-md bg-warm-gold px-6 py-3.5 text-sm font-semibold text-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:px-7 sm:py-4"
          >
            <span>Explore Drinks</span>
            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 lg:left-auto lg:right-10 lg:translate-x-0"
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">
            Explore Menu
          </span>
          <HiArrowDown className="animate-bounce text-sm" />
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-white/10"
      />
    </section>
  );
};

MenuHero.propTypes = {
  primaryCtaPath: PropTypes.string,
};

export default MenuHero;