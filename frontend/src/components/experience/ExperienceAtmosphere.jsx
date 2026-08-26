import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const ExperienceAtmosphere = ({ visitPath = "/visit" }) => {
  return (
    <section
      aria-labelledby="experience-atmosphere-heading"
      className="relative overflow-hidden bg-coffee-dark px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative min-h-[620px] overflow-hidden rounded-coffee-xl sm:min-h-[680px] md:min-h-[720px] lg:min-h-[760px]"
        >
          <motion.img
            src="/Experiance/13.webp"
            alt="Friends enjoying a moment together at Wude"
            loading="lazy"
            decoding="async"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute left-6 top-6 sm:left-8 sm:top-8 md:left-10 md:top-10"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/70">
                The Atmosphere
              </span>
            </div>
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10 lg:p-14">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-4xl"
            >
              <h2
                id="experience-atmosphere-heading"
                className="font-display text-4xl leading-[1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                A table for
                <br />
                <span className="italic text-warm-gold">
                  every kind of moment.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                Come alone with a book. Bring someone you haven't seen in a
                while. Meet after work. Celebrate something small. There is
                always a reason to stay a little longer.
              </p>

              <div className="mt-8">
                <Link
                  to={visitPath}
                  aria-label="Plan your visit to Wude"
                  className="group inline-flex items-center gap-3 rounded-coffee-md bg-white px-6 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:bg-warm-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark"
                >
                  <span>Plan your visit</span>
                  <HiArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute right-6 top-1/2 hidden max-w-[180px] -translate-y-1/2 md:right-10 md:block lg:right-14 lg:max-w-[220px]"
          >
            <blockquote className="border-l border-warm-gold/60 pl-5">
              <p className="font-display text-xl italic leading-tight text-white/80 lg:text-2xl">
                Good coffee.
                <br />
                Good people.
                <br />
                Good time.
              </p>
            </blockquote>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceAtmosphere.propTypes = {
  visitPath: PropTypes.string,
};

export default ExperienceAtmosphere;