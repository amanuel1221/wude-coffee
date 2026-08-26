import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi2";
import SectionEdge from "./SectionEdge";

const PHILOSOPHY_PILLARS = [
  { step: "01", title: "Origin" },
  { step: "02", title: "Craft" },
  { step: "03", title: "Connection" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const BrandIntro = () => {
  return (
    <section
      aria-labelledby="brand-philosophy-heading"
      className="relative overflow-hidden bg-coffee-bg px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-px -translate-x-1/2 bg-coffee-dark/10"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center justify-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee-muted sm:text-xs">
              The Wude Philosophy
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
          </motion.div>

          <motion.h2
            id="brand-philosophy-heading"
            variants={itemVariants}
            className="font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            More than coffee.
            <br />
            <span className="italic text-copper">A place to belong.</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-8 max-w-2xl text-base leading-7 text-coffee-muted sm:text-lg sm:leading-8"
          >
            Rooted in Ethiopia&apos;s deep coffee culture, Wude brings together
            carefully crafted coffee, thoughtful food, and the simple pleasure
            of sharing time together.
          </motion.p>
        </motion.header>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={containerVariants}
          aria-label="Core Pillars of Wude Coffee"
          className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10"
        >
          {PHILOSOPHY_PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center sm:flex-row sm:gap-10"
            >
              <motion.li variants={itemVariants} className="text-center">
                <span className="block font-display text-2xl text-coffee-dark">
                  {pillar.step}
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                  {pillar.title}
                </span>
              </motion.li>

              {index < PHILOSOPHY_PILLARS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-8 w-px bg-coffee-dark/15 sm:block"
                />
              )}
            </div>
          ))}
        </motion.ol>

        <motion.a
          href="#signature-coffee"
          aria-label="Scroll down to discover Wude signature coffee menu"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 inline-flex flex-col items-center gap-2 text-coffee-muted transition-colors duration-300 hover:text-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
        >
          <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">
            Discover Wude
          </span>
          <HiArrowDown
            aria-hidden="true"
            className="animate-bounce text-sm text-copper"
          />
        </motion.a>
      </div>

      <SectionEdge
        variant="torn"
        color="bg-coffee-surface"
        position="bottom"
      />
    </section>
  );
};

export default BrandIntro;