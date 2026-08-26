import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { NavLink } from "react-router-dom";
import SectionEdge from "./SectionEdge";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const CoffeeOrigin = () => {
  return (
    <section
      aria-labelledby="coffee-origin-title"
      className="relative overflow-hidden bg-coffee-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-ethiopian-green/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-40">
        <motion.figure
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-coffee-lg"
        >
          <motion.img
            src="/Farm/farm1.webp"
            alt="Lush green coffee trees on an Ethiopian highland farm in Yirgacheffe"
            className="aspect-[4/5] h-full w-full object-cover"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          />

          <figcaption className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/80">
              Ethiopian Highlands
            </span>
            <div aria-hidden="true" className="mt-2 h-px w-full bg-white/20" />
          </figcaption>
        </motion.figure>

        <motion.div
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
            <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60 sm:text-xs">
              Where It Begins
            </span>
          </motion.div>

          <motion.h2
            id="coffee-origin-title"
            variants={itemVariants}
            className="font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            From the birthplace
            <br />
            <span className="italic text-warm-gold">of coffee.</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-7 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:mx-0"
          >
            Ethiopia is where coffee&apos;s story begins. From highland forests and
            small family farms to carefully prepared cups, coffee is deeply
            woven into everyday life and culture.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:mx-0"
          >
            At Wude, we carry that spirit into every cup — honoring the origin
            while creating an experience made for today.
          </motion.p>

          <motion.dl
            variants={itemVariants}
            className="mx-auto mt-10 grid max-w-md grid-cols-2 border-y border-white/10 lg:mx-0"
          >
            <div className="border-r border-white/10 py-5 text-center lg:text-left">
              <dt className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Origin
              </dt>
              <dd className="font-display text-3xl text-white">01</dd>
            </div>

            <div className="py-5 pl-5 text-center lg:text-left">
              <dt className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Craft
              </dt>
              <dd className="font-display text-3xl text-white">02</dd>
            </div>
          </motion.dl>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex justify-center lg:justify-start"
          >
            <NavLink
              to="/story"
              aria-label="Discover our Ethiopian coffee origin story"
              className="group inline-flex items-center gap-3 rounded-coffee-md border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-warm-gold hover:bg-warm-gold hover:text-coffee-dark focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark"
            >
              <span>Discover Our Origin</span>
              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>
          </motion.div>
        </motion.div>
      </div>

      <SectionEdge
        variant="wave"
        color="text-coffee-surface"
        position="bottom"
      />
    </section>
  );
};

export default CoffeeOrigin;