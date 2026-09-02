import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowDown, HiArrowRight } from "react-icons/hi2";

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 70,
    rotateX: 35,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const MenuHero = ({ primaryCtaPath = "#drinks" }) => {
  return (
    <section
      aria-labelledby="menu-hero-heading"
      className="relative min-h-[68vh] overflow-hidden bg-coffee-dark pt-20 sm:min-h-[70vh] md:min-h-[72vh] md:pt-24 lg:min-h-[76vh]"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          scale: {
            duration: 8,
            ease: "linear",
          },
          opacity: {
            duration: 1.2,
            ease: "easeOut",
          },
        }}
        className="absolute inset-0"
      >
        <img
          src="/faah.webp"
          alt="Coffee and food presentation at Wude Coffee House"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/35"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(181,138,69,0.10),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-7xl translate-y-9 flex-col items-center justify-center px-5 pb-20 pt-10 text-center sm:min-h-[70vh] sm:translate-y-0 sm:px-6 md:min-h-[72vh] md:px-8 lg:min-h-[76vh] lg:items-start lg:justify-center lg:px-10 lg:pb-10 lg:text-left">
        <motion.h1
          id="menu-hero-heading"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.14,
                delayChildren: 0.3,
              },
            },
          }}
          style={{
            perspective: "1000px",
          }}
          className="max-w-5xl font-display text-[3.4rem] font-medium leading-[0.88] tracking-[-0.045em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)] sm:text-6xl md:text-7xl lg:text-[6.5rem]"
        >
          <motion.span
            variants={wordVariants}
            className="inline-block"
          >
            Our
          </motion.span>{" "}

          <motion.span
            variants={wordVariants}
            className="inline-block font-medium italic text-[#B58A45]"
          >
            Yummy
          </motion.span>{" "}

          <motion.span
            variants={wordVariants}
            className="inline-block"
          >
            Menu
          </motion.span>

          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 1.15,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="ml-2 inline-block text-[#B58A45]"
          >
            .
          </motion.span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 25,
            filter: "blur(6px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.9,
            delay: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8 lg:max-w-xl"
        >
          From carefully prepared Ethiopian coffee to comforting breakfast
          and house favorites, discover something made for your moment.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 1.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 flex items-center justify-center lg:justify-start"
        >
          <a
            href={primaryCtaPath}
            aria-label="Explore the drinks menu section"
            className="group inline-flex items-center gap-3 rounded-coffee-md bg-warm-gold px-6 py-3.5 text-sm font-semibold text-white shadow-coffee-soft transition-all duration-300 hover:-translate-y-1 hover:bg-coffee hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:px-7 sm:py-4"
          >
            <span>Explore Menu</span>

            <HiArrowRight
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1.4,
          }}
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 lg:left-auto lg:right-10 lg:translate-x-0"
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">
            Explore Menu
          </span>

          <motion.div
            animate={{
              y: [0, 5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <HiArrowDown className="text-sm" />
          </motion.div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-white/10"
      />
    </section>
  );
};

MenuHero.propTypes = {
  primaryCtaPath: PropTypes.string,
};

export default MenuHero;