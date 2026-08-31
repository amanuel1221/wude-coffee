import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { NavLink } from "react-router-dom";
import SectionEdge from "./SectionEdge";

const EXPERIENCE_HIGHLIGHTS = [
  { label: "Crafted", value: "Coffee" },
  { label: "Thoughtful", value: "Food" },
  { label: "Shared", value: "Moments" },
];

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

const Experience = () => {
  return (
    <section
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-coffee-bg px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      {/* Background Details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-warm-gold/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-ethiopian-green/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Intro */}
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="mb-16 text-center lg:mb-20"
        >
          <motion.div
            variants={itemVariants}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-copper"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee-muted sm:text-xs">
              The Wude Experience
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-copper"
            />
          </motion.div>

          <motion.h2
            id="experience-heading"
            variants={itemVariants}
            className="mx-auto max-w-4xl font-display text-[2.7rem] font-medium leading-[1] tracking-[-0.03em] text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Come for Wude.
            <br />
            Stay for the moment.
          </motion.h2>
        </motion.header>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24">
          {/* Image Collage */}
          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            {/* Main Image */}
            <motion.figure
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden rounded-coffee-lg"
            >
              <motion.img
                src="/Experiance/image1.webp"
                alt="Guests enjoying coffee and conversation at Wude Coffee House"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
              />
            </motion.figure>

            {/* Secondary Image */}
            <motion.figure
              initial={{
                opacity: 0,
                y: 40,
                x: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute -bottom-8 -right-4 w-36 overflow-hidden rounded-coffee-md border-4 border-coffee-bg shadow-coffee-medium sm:-right-8 sm:w-44 md:w-52"
            >
              <img
                src="/Experiance/image2.webp"
                alt="Wude Coffee barista carefully preparing handcrafted coffee"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </motion.figure>

            {/* Section Number */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
                delay: 0.5,
              }}
              aria-hidden="true"
              className="absolute left-4 top-4 flex h-14 w-14 items-center justify-center rounded-full bg-coffee-dark font-display text-xl text-warm-gold sm:left-6 sm:top-6"
            >
              04
            </motion.div>
          </div>

          {/* Brand Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={containerVariants}
            className="text-center lg:text-left"
          >
            {/* Small Label */}
            <motion.div
              variants={itemVariants}
              className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-copper"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-xs">
                A Place to Slow Down
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h3
              variants={itemVariants}
              className="mx-auto max-w-xl font-display text-3xl font-medium leading-[1.05] tracking-tight text-coffee-dark sm:text-4xl md:text-5xl lg:mx-0"
            >
              Wude is made for
              <br />
              <span className="text-copper">
                good moments.
              </span>
            </motion.h3>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mx-auto mt-7 max-w-lg text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8 lg:mx-0"
            >
              At Wude Coffee House, coffee is only the beginning.
              A place for slow mornings, good conversations, and
              time spent with people who matter.
            </motion.p>

            {/* Experience Highlights */}
            <motion.dl
              variants={itemVariants}
              className="mx-auto mt-9 grid max-w-lg grid-cols-3 border-y border-coffee-dark/10 lg:mx-0"
            >
              {EXPERIENCE_HIGHLIGHTS.map((item, index) => (
                <div
                  key={item.value}
                  className={`py-5 text-center lg:text-left ${
                    index < EXPERIENCE_HIGHLIGHTS.length - 1
                      ? "border-r border-coffee-dark/10 px-2"
                      : ""
                  }`}
                >
                  <dd className="font-display text-xl font-medium leading-tight text-coffee-dark">
                    {item.value}
                  </dd>

                  <dt className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
                    {item.label}
                  </dt>
                </div>
              ))}
            </motion.dl>

            {/* CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex justify-center lg:justify-start"
            >
              <NavLink
                to="/visit"
                aria-label="Visit Wude Coffee House"
                className="group inline-flex items-center gap-3 rounded-coffee-md bg-coffee px-6 py-3.5 text-sm font-semibold text-coffee-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee-dark hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
              >
                <span>Visit Wude</span>

                <HiArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </NavLink>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Section Edge */}
      <SectionEdge
        variant="wave"
        color="text-coffee-surface"
        position="bottom"
      />
    </section>
  );
};

export default Experience;