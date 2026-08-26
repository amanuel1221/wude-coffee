import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight, HiMapPin } from "react-icons/hi2";
import { Link } from "react-router-dom";

const ExperienceCTA = ({ visitPath = "/visit", menuPath = "/menu" }) => {
  return (
    <section
      aria-labelledby="experience-cta-heading"
      className="overflow-hidden bg-coffee-surface px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-coffee-xl bg-ethiopian-green px-6 py-14 text-center sm:px-10 sm:py-16 md:px-16 md:py-20 lg:px-24 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border border-white/10 md:h-80 md:w-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full border border-white/10 md:h-96 md:w-96"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl md:h-64 md:w-64"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex items-center justify-center gap-3"
            >
              <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">
                Come by sometime
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
            </motion.div>

            <motion.h2
              id="experience-cta-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-6 font-display text-4xl leading-[1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Your next good moment
              <br />
              <span className="italic text-warm-gold">starts here.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
            >
              Whether you're meeting someone, taking a break, or simply looking
              for a great cup of Ethiopian coffee, we'd love to have you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                to={visitPath}
                aria-label="Visit Wude Coffee location"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-coffee-md bg-white px-6 py-3.5 text-sm font-semibold text-ethiopian-green transition-all duration-300 hover:bg-warm-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-ethiopian-green sm:w-auto"
              >
                <HiMapPin aria-hidden="true" className="text-base" />
                <span>Visit Wude</span>
                <HiArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to={menuPath}
                aria-label="Explore Wude Coffee menu"
                className="inline-flex w-full items-center justify-center rounded-coffee-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-ethiopian-green sm:w-auto"
              >
                Explore Menu
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <span
            aria-hidden="true"
            className="h-px w-10 bg-coffee-dark/10"
          />
          <span className="font-display text-sm italic text-coffee-muted">
            Coffee. Food. People. Moments.
          </span>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-coffee-dark/10"
          />
        </motion.div>
      </div>
    </section>
  );
};

ExperienceCTA.propTypes = {
  visitPath: PropTypes.string,
  menuPath: PropTypes.string,
};

export default ExperienceCTA;