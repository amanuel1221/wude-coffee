import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const defaultPillars = [
  { label: "Coffee", subtitle: "Carefully prepared" },
  { label: "Food", subtitle: "Made with care" },
  { label: "People", subtitle: "Always welcome" },
];

const StoryExperience = ({
  eyebrow = "The Experience",
  title = "Come for the coffee.",
  italicTitle = "Stay for the moment.",
  quote = "The best conversations don't always need a reason to begin.",
  description = "Whether you're starting your morning with a quiet cup, meeting someone for lunch, or staying late into the afternoon, Wude is designed to give you space to slow down and enjoy the moment.",
  imageSrc = "/Story/4.webp",
  imageAlt = "People enjoying coffee at Wude",
  imageBadge = "Slow moments",
  pillars = defaultPillars,
  ctaText = "See what's on the menu",
  ctaPath = "/menu",
}) => {
  return (
    <section
      aria-labelledby="story-experience-heading"
      className="overflow-hidden bg-coffee-surface px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {eyebrow}
            </span>
          </div>

          <h2
            id="story-experience-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {title}
            <br />
            <span className="italic text-copper">{italicTitle}</span>
          </h2>
        </motion.header>

        {/* Main Experience Visual Container */}
        <div className="relative min-h-[620px] overflow-hidden rounded-coffee-xl sm:min-h-[680px] md:min-h-[720px] lg:min-h-[760px]">
          <motion.div
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5"
          />

          {/* Floating Quote Card */}
          <motion.blockquote
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-6 left-5 right-5 rounded-coffee-lg border border-white/15 bg-coffee-dark/80 p-6 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-lg sm:p-8 md:bottom-10 md:left-10 lg:bottom-12 lg:left-12 lg:max-w-xl"
          >
            <span
              aria-hidden="true"
              className="font-display text-4xl leading-none text-warm-gold"
            >
              “
            </span>

            <p className="mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">
              {quote}
            </p>

            <footer className="mt-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
              <cite className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/50 not-italic">
                The Wude Experience
              </cite>
            </footer>
          </motion.blockquote>

          {/* Top Label Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="absolute right-5 top-5 sm:right-8 sm:top-8 lg:right-10 lg:top-10"
          >
            <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
              {imageBadge}
            </span>
          </motion.div>
        </div>

        {/* Bottom Details Section */}
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:items-end md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <p className="max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
              {description}
            </p>
          </motion.div>

          {/* Experience Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6 sm:grid-cols-3"
          >
            {pillars.map((pillar, index) => (
              <div key={index}>
                <span className="font-display text-2xl text-coffee-dark">
                  {pillar.label}
                </span>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-coffee-muted">
                  {pillar.subtitle}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-10"
        >
          <Link
            to={ctaPath}
            aria-label={`${ctaText} - View offerings`}
            className="group inline-flex items-center gap-3 text-sm font-semibold text-coffee-dark transition-colors duration-300 hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 focus:ring-offset-coffee-surface"
          >
            <span>{ctaText}</span>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-coffee-dark/15 transition-all duration-300 group-hover:border-copper group-hover:bg-copper group-hover:text-white"
            >
              <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

StoryExperience.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  quote: PropTypes.string,
  description: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  imageBadge: PropTypes.string,
  pillars: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      subtitle: PropTypes.string.isRequired,
    })
  ),
  ctaText: PropTypes.string,
  ctaPath: PropTypes.string,
};

export default StoryExperience;