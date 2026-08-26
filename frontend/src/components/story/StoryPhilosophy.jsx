import PropTypes from "prop-types";
import { motion } from "framer-motion";

const defaultPrinciples = [
  {
    number: "01",
    title: "Craft",
    description:
      "We believe a great cup begins with attention. From the beans we choose to the way each drink is prepared, every detail has a purpose.",
    accent: "Every cup deserves care.",
  },
  {
    number: "02",
    title: "Connection",
    description:
      "Coffee creates space for people. A quick morning cup, a long conversation, or an unexpected meeting can become part of something memorable.",
    accent: "Coffee brings people together.",
  },
  {
    number: "03",
    title: "Culture",
    description:
      "Ethiopia's coffee tradition is part of who we are. We celebrate its history while creating a modern place for that tradition to continue.",
    accent: "Rooted in where coffee began.",
  },
];

const StoryPhilosophy = ({
  eyebrow = "What We Believe",
  title = "We believe the best",
  italicTitle = "coffee experiences",
  titleEnding = "are about more than coffee.",
  introDescription = "Wude brings together the things we value most: thoughtful craft, genuine connection, and the culture that gives Ethiopian coffee its soul.",
  principles = defaultPrinciples,
  bottomQuoteText = "This is the kind of place we want Wude to be:",
  bottomQuoteItalicText = "warm, thoughtful, and worth returning to.",
}) => {
  return (
    <section
      aria-labelledby="story-philosophy-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* Intro Section */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Eyebrow Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-copper" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
                {eyebrow}
              </span>
            </div>
          </motion.div>

          {/* Main Heading & Intro Body */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2
              id="story-philosophy-heading"
              className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
            >
              {title}{" "}
              <span className="italic text-copper">{italicTitle}</span>{" "}
              {titleEnding}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
              {introDescription}
            </p>
          </motion.div>
        </div>

        {/* Principles List */}
        <div className="mt-16 border-t border-coffee-dark/10 md:mt-24">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid gap-6 border-b border-coffee-dark/10 py-10 md:grid-cols-[100px_0.8fr_1.2fr] md:items-center md:gap-10 md:py-14 lg:grid-cols-[120px_0.8fr_1.2fr] lg:gap-16"
            >
              {/* Number Accent */}
              <div>
                <span className="block font-display text-3xl text-copper transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                  {principle.number}
                </span>
              </div>

              {/* Principle Title & Subtitle */}
              <div>
                <h3 className="font-display text-4xl text-coffee-dark transition-colors duration-300 group-hover:text-copper sm:text-5xl md:text-6xl">
                  {principle.title}
                </h3>

                <p className="mt-3 font-display text-base italic text-coffee-muted sm:text-lg">
                  {principle.accent}
                </p>
              </div>

              {/* Principle Description */}
              <div className="max-w-xl">
                <p className="text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
                  {principle.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Statement / Closing Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mt-16 max-w-3xl md:mt-24"
        >
          <blockquote className="m-0 p-0 border-none">
            <p className="font-display text-2xl leading-tight text-coffee-dark sm:text-3xl md:text-4xl">
              {bottomQuoteText}{" "}
              <span className="italic text-copper">
                {bottomQuoteItalicText}
              </span>
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

StoryPhilosophy.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  titleEnding: PropTypes.string,
  introDescription: PropTypes.string,
  principles: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      accent: PropTypes.string.isRequired,
    })
  ),
  bottomQuoteText: PropTypes.string,
  bottomQuoteItalicText: PropTypes.string,
};

export default StoryPhilosophy;