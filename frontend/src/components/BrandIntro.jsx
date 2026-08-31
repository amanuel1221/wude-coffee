import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi2";
import SectionEdge from "./SectionEdge";

const PHILOSOPHY_PILLARS = [
  {
    step: "01",
    title: "Origin",
  },
  {
    step: "02",
    title: "Craft",
  },
  {
    step: "03",
    title: "Connection",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const revealUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const revealSlow = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineReveal = {
  hidden: {
    scaleY: 0,
    opacity: 0,
  },

  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const BrandIntro = () => {
  return (
    <section
      aria-labelledby="brand-philosophy-heading"
      className="
        relative
        overflow-hidden
        bg-coffee-bg
        px-5
        py-24

        sm:px-6
        sm:py-28

        md:px-8
        md:py-32

        lg:px-10
        lg:py-36
      "
    >
      {/* Top decorative line */}

      <motion.div
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.8,
        }}
        variants={lineReveal}
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-24
          w-px
          origin-top
          -translate-x-1/2
          bg-coffee-dark/10
        "
      />

      {/* Content */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-5xl
          text-center
        "
      >
        {/* Header */}

        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          variants={containerVariants}
        >
          {/* Eyebrow */}

          <motion.div
            variants={revealUp}
            className="
              mb-6
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-copper/70
              "
            />

            <span
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.35em]
                text-coffee-muted

                sm:text-[11px]
              "
            >
              The Wude Way
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-copper/70
              "
            />
          </motion.div>

          {/* Heading */}

          <motion.h2
            id="brand-philosophy-heading"
            variants={revealUp}
            className="
              mx-auto
              max-w-4xl
              font-display
              text-[2.8rem]
              font-medium
              leading-[1]
              tracking-[-0.03em]
              text-coffee-dark

              sm:text-5xl

              md:text-6xl

              lg:text-7xl
            "
          >
            More than coffee.
            <br className="sm:hidden" />

            <span className="sm:ml-3">
              A place to slow down.
            </span>
          </motion.h2>

          {/* Description */}

          <motion.p
            variants={revealSlow}
            className="
              mx-auto
              mt-7
              max-w-xl
              text-sm
              leading-6
              text-coffee-muted

              sm:text-base
              sm:leading-7
            "
          >
            Ethiopian coffee, good food, and time worth sharing.
          </motion.p>
        </motion.header>

        {/* Philosophy pillars */}

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.35,
          }}
          variants={containerVariants}
          aria-label="Core pillars of Wude Coffee"
          className="
            mt-14
            flex
            flex-col
            items-center
            justify-center
            gap-7

            sm:flex-row
            sm:gap-0
          "
        >
          {PHILOSOPHY_PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              className="
                flex
                flex-col
                items-center

                sm:flex-row
              "
            >
              {/* Pillar */}

              <motion.li
                variants={revealUp}
                className="
                  min-w-[120px]
                  text-center
                "
              >
                {/* Number */}

                <motion.span
                  variants={revealSlow}
                  className="
                    block
                    font-display
                    text-2xl
                    font-medium
                    text-coffee-dark
                  "
                >
                  {pillar.step}
                </motion.span>

                {/* Title */}

                <motion.span
                  variants={revealSlow}
                  className="
                    mt-1
                    block
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.22em]
                    text-coffee-muted
                  "
                >
                  {pillar.title}
                </motion.span>
              </motion.li>

              {/* Divider */}

              {index < PHILOSOPHY_PILLARS.length - 1 && (
                <motion.span
                  aria-hidden="true"
                  initial={{
                    scaleY: 0,
                    opacity: 0,
                  }}
                  whileInView={{
                    scaleY: 1,
                    opacity: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}
                  transition={{
                    delay: 0.35 + index * 0.12,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    hidden
                    h-8
                    w-px
                    origin-center
                    bg-coffee-dark/15

                    sm:mx-8
                    sm:block

                    lg:mx-12
                  "
                />
              )}
            </div>
          ))}
        </motion.ol>

        {/* Discover */}

        <motion.a
          href="#signature-coffee"
          aria-label="Discover Wude signature coffee"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            delay: 0.65,
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-14
            inline-flex
            flex-col
            items-center
            gap-2
            text-coffee-muted
            transition-colors
            duration-300
            hover:text-copper
            focus:outline-none
            focus:ring-2
            focus:ring-copper
            focus:ring-offset-2
          "
        >
          <span
            className="
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.3em]
            "
          >
            Discover Wude
          </span>

          <HiArrowDown
            aria-hidden="true"
            className="
              animate-bounce
              text-sm
              text-copper
            "
          />
        </motion.a>
      </div>

      {/* Section edge */}

      <SectionEdge
        variant="torn"
        color="bg-coffee-surface"
        position="bottom"
      />
    </section>
  );
};

export default BrandIntro;