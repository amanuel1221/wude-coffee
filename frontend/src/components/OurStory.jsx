import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

const storyLines = [
  "Coffee has always been more than a drink.",
  "It is a reason to gather, to talk, to pause, and to share a moment.",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const OurStory = () => {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative overflow-hidden bg-coffee-surface px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-ethiopian-green/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg lg:mx-0"
        >
          <figure className="relative overflow-hidden rounded-coffee-lg">
            <motion.img
              src="/Story/coffee-house.webp"
              alt="Cozy interior seating and traditional coffee brewing area at Wude Coffee House"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
            />
          </figure>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -bottom-6 left-4 rounded-coffee-md bg-coffee-dark px-5 py-4 shadow-coffee-medium sm:left-6"
          >
            <span className="block font-display text-2xl text-white">WUDE</span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em] text-warm-gold">
              Coffee & Connection
            </span>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            aria-hidden="true"
            className="absolute right-4 top-4 font-display text-5xl text-white/30 sm:right-6 sm:top-6"
          >
            05
          </motion.span>
        </motion.div>

        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={containerVariants}
          className="text-center lg:text-left"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee-muted sm:text-xs">
              Our Story
            </span>
          </motion.div>

          <motion.h2
            id="our-story-heading"
            variants={itemVariants}
            className="font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            A coffee house
            <br />
            <span className="italic text-copper">with a story to tell.</span>
          </motion.h2>

          <div className="mt-8 space-y-5">
            {storyLines.map((line) => (
              <motion.p
                key={line}
                variants={itemVariants}
                className="mx-auto max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8 lg:mx-0"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.hr
            variants={itemVariants}
            className="mx-auto my-8 max-w-xl border-t border-coffee-dark/10 lg:mx-0"
          />

          <motion.blockquote
            variants={itemVariants}
            className="mx-auto max-w-xl font-display text-xl italic leading-relaxed text-coffee-dark sm:text-2xl lg:mx-0"
          >
            "Every cup is an invitation to slow down and be present."
          </motion.blockquote>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex justify-center lg:justify-start"
          >
            <NavLink
              to="/story"
              aria-label="Learn more about the story behind Wude Coffee House"
              className="group inline-flex items-center gap-3 rounded-coffee-md bg-coffee px-6 py-3.5 text-sm font-semibold text-coffee-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee-dark hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
            >
              <span>Learn Our Story</span>
              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
};

export default OurStory;