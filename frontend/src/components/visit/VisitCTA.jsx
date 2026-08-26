import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiMapPin } from "react-icons/hi2";

const VisitCTA = ({
  eyebrow = "Until We Meet",
  title = "See you",
  italicTitle = "at Wude.",
  description = "Come for the coffee. Stay for the conversation. Leave with a moment worth remembering.",
  primaryAction = {
    label: "Explore Menu",
    to: "/menu",
  },
  secondaryAction = {
    label: "Get Directions",
    href: "#location",
  },
  footerPhrase = "Your cup is waiting.",
}) => {
  return (
    <section
      aria-labelledby="visit-cta-heading"
      className="relative overflow-hidden bg-ethiopian-green px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-36 lg:px-10 lg:py-44"
    >
      {/* Decorative Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-gold/10 blur-3xl"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70">
            {eyebrow}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          id="visit-cta-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {title}
          <br />
          <span className="italic text-warm-gold">{italicTitle}</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
        >
          {description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          {primaryAction && (
            <Link
              to={primaryAction.to}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md bg-warm-gold px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-coffee-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ethiopian-green sm:w-auto"
            >
              <span>{primaryAction.label}</span>
              <HiArrowRight
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          )}

          {secondaryAction && (
            <a
              href={secondaryAction.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-coffee-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ethiopian-green sm:w-auto"
            >
              <HiMapPin aria-hidden="true" className="text-base" />
              <span>{secondaryAction.label}</span>
            </a>
          )}
        </motion.div>

        {/* Bottom Decorative Phrase */}
        {footerPhrase && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-14 flex items-center justify-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-10 bg-white/20" />
            <span className="font-display text-sm italic text-white/45">
              {footerPhrase}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-white/20" />
          </motion.div>
        )}
      </div>
    </section>
  );
};

VisitCTA.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  primaryAction: PropTypes.shape({
    label: PropTypes.string.isRequired,
    to: PropTypes.string.isRequired,
  }),
  secondaryAction: PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  }),
  footerPhrase: PropTypes.string,
};

export default VisitCTA;