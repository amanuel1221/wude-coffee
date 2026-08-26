import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const StoryBeginning = ({
  eyebrow = "The Beginning",
  title = "It started with a",
  italicTitle = "simple idea.",
  paragraphs = [
    "Coffee has always been more than a drink. In Ethiopia, it is a reason to gather, a reason to talk, and a reason to make time for one another.",
    "Wude was created from that feeling. A place where the richness of Ethiopian coffee could meet a modern coffee-house experience without losing the warmth and character that make it special.",
    "From the first cup in the morning to long conversations around a table, we believe the best moments are rarely rushed.",
  ],
  quote = "A good cup gives you a reason to stay a little longer.",
  imageSrc = "/Story/3.webp",
  imageAlt = "Coffee being prepared at Wude",
  imageTag = "Where it began",
  ctaText = "Discover our coffee",
  ctaPath = "/menu",
}) => {
  return (
    <section
      aria-labelledby="story-beginning-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 h-full w-full rounded-coffee-lg border border-copper/30 sm:-bottom-5 sm:-right-5"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-coffee-lg bg-coffee-surface sm:aspect-[5/6] lg:aspect-[4/5]">
            <motion.img
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
            />
          </div>

          <div className="absolute bottom-5 left-5 rounded-full bg-coffee-dark/80 px-4 py-2 backdrop-blur-md sm:bottom-6 sm:left-6">
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80">
              {imageTag}
            </span>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {eyebrow}
            </span>
          </div>

          <h2
            id="story-beginning-heading"
            className="mt-5 max-w-xl font-display text-4xl leading-[1.05] text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {title}{" "}
            <span className="italic text-copper">{italicTitle}</span>
          </h2>

          <div className="mt-7 max-w-xl space-y-5 text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {quote && (
            <blockquote className="mt-8 border-l-2 border-copper pl-5 sm:mt-10">
              <p className="font-display text-lg italic leading-7 text-coffee-dark sm:text-xl">
                &ldquo;{quote}&rdquo;
              </p>
            </blockquote>
          )}

          <div className="mt-8">
            <Link
              to={ctaPath}
              aria-label={`${ctaText} menu`}
              className="group inline-flex items-center gap-3 text-sm font-semibold text-coffee-dark transition-colors duration-300 hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 focus:ring-offset-coffee-bg"
            >
              <span>{ctaText}</span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-coffee-dark/15 transition-all duration-300 group-hover:border-copper group-hover:bg-copper group-hover:text-white"
              >
                <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

StoryBeginning.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  paragraphs: PropTypes.arrayOf(PropTypes.string),
  quote: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  imageTag: PropTypes.string,
  ctaText: PropTypes.string,
  ctaPath: PropTypes.string,
};

export default StoryBeginning;