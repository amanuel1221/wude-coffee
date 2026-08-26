import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const MenuClosingCTA = ({ primaryCtaPath = "/visit", showHomeLink = true }) => {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden bg-coffee-dark px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-copper/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-ethiopian-green/10 blur-3xl"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold/60" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-warm-gold">
            One More Thing
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold/60" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="closing-cta-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 font-display text-4xl leading-tight text-coffee-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Come for the coffee.
          <br />
          <span className="italic text-warm-gold">Stay for the moment.</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-sm leading-7 text-coffee-white/60 sm:text-base sm:leading-8"
        >
          Every cup has a story, every table has a moment, and there is always
          room for one more.
        </motion.p>

        {/* CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            to={primaryCtaPath}
            className="group inline-flex items-center gap-3 rounded-coffee-md bg-coffee-white px-6 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:bg-warm-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:px-7 sm:py-4"
          >
            Visit Wude
            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {showHomeLink && (
            <Link
              to="/"
              className="inline-flex items-center rounded-coffee-md border border-coffee-white/20 px-6 py-3.5 text-sm font-medium text-coffee-white/80 transition-all duration-300 hover:border-warm-gold hover:text-warm-gold focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:px-7 sm:py-4"
            >
              Back Home
            </Link>
          )}
        </motion.div>
      </div>

      {/* BOTTOM DECORATION */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute bottom-8 left-1/2 h-px w-24 -translate-x-1/2 origin-center bg-warm-gold/40"
      />
    </section>
  );
};

MenuClosingCTA.propTypes = {
  primaryCtaPath: PropTypes.string,
  showHomeLink: PropTypes.bool,
};

export default MenuClosingCTA;