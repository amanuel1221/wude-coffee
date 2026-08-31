import { motion } from "framer-motion";
import {useMemo} from "react"
import { NavLink } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import SectionEdge from "./SectionEdge";

const storyLines = [
  "At Wude Coffee House, coffee is a reason to slow down and come together.",
  "Inspired by Ethiopia's coffee culture, Wude brings good coffee, good food, and good company into one welcoming place.",
];

/* =========================================================
   FLOATING COFFEE BEANS
   ========================================================= */

const CoffeeParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 26 }, (_, i) => {
      const depth = Math.random();

      return {
        id: i,

        // Starting position
        x: Math.random() * 110 - 5,
        y: Math.random() * 110 - 5,

        // Size based on depth
        size:
          depth > 0.8
            ? Math.random() * 28 + 32
            : depth > 0.45
              ? Math.random() * 16 + 20
              : Math.random() * 8 + 10,

        // Animation speed
        duration:
          depth > 0.8
            ? Math.random() * 10 + 18
            : Math.random() * 10 + 14,

        // Negative delay means particles are already
        // at different points in their animation
        delay: Math.random() * -15,

        // Floating movement
        moveX: (Math.random() - 0.5) * 120,
        moveY: (Math.random() - 0.5) * 160,

        // Rotation
        startRotation: Math.random() * 360,

        rotation:
          Math.random() > 0.5
            ? Math.random() * 180 + 180
            : -(Math.random() * 180 + 180),

        // Opacity based on depth
        opacity:
          depth > 0.8
            ? Math.random() * 0.2 + 0.55
            : Math.random() * 0.25 + 0.25,

        // Slight blur for distant beans
        blur:
          depth > 0.8
            ? Math.random() * 1.5
            : depth < 0.25
              ? 0.8
              : 0,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size * 0.62,
            opacity: particle.opacity,
            filter: `blur(${particle.blur}px)`,
          }}
          initial={{
            x: 0,
            y: 0,
            rotate: particle.startRotation,
          }}
          animate={{
            x: [
              0,
              particle.moveX,
              particle.moveX * -0.35,
              0,
            ],

            y: [
              0,
              particle.moveY,
              particle.moveY * -0.4,
              0,
            ],

            rotate: [
              particle.startRotation,
              particle.startRotation + particle.rotation * 0.4,
              particle.startRotation + particle.rotation * 0.75,
              particle.startRotation + particle.rotation,
            ],

            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Coffee Bean */}
          <div
            className="relative h-full w-full rounded-[50%]"
            style={{
              background: `
                radial-gradient(
                  ellipse at 28% 22%,
                  rgba(255,255,255,0.3) 0%,
                  rgba(255,255,255,0.08) 12%,
                  transparent 25%
                ),
                linear-gradient(
                  135deg,
                  #8b5635 0%,
                  #60361f 38%,
                  #3b2013 72%,
                  #24130c 100%
                )
              `,

              boxShadow: `
                inset -3px -4px 6px rgba(0,0,0,0.4),
                inset 2px 2px 4px rgba(255,255,255,0.12),
                0 5px 12px rgba(36,26,21,0.15)
              `,
            }}
          >
            {/* Coffee Bean Groove */}
            <span
              className="absolute left-1/2 top-[5%] h-[90%] w-[18%] -translate-x-1/2 rotate-[20deg] rounded-full"
              style={{
                background: `
                  linear-gradient(
                    to right,
                    transparent 0%,
                    rgba(20,10,5,0.15) 20%,
                    rgba(20,10,5,0.7) 50%,
                    rgba(20,10,5,0.15) 80%,
                    transparent 100%
                  )
                `,
              }}
            />

            {/* Bean Highlight */}
            <span className="absolute left-[20%] top-[18%] h-[15%] w-[20%] rounded-full bg-white/10 blur-[1px]" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

/* =========================================================
   STORY ANIMATION VARIANTS
   ========================================================= */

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
    y: 35,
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

/* =========================================================
   OUR STORY
   ========================================================= */

const OurStory = () => {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative overflow-hidden bg-coffee-surface px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      {/* =====================================================
          FLOATING COFFEE BEANS
          ===================================================== */}

      <CoffeeParticles />

      {/* =====================================================
          DECORATIVE BACKGROUND
          ===================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 z-0 h-80 w-80 rounded-full bg-warm-gold/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 z-0 h-96 w-96 rounded-full bg-ethiopian-green/5 blur-3xl"
      />

      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

        {/* ===================================================
            IMAGE
            =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -70,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full max-w-lg lg:mx-0"
        >
          {/* Main Image */}
          <figure className="relative overflow-hidden rounded-coffee-lg">
            <motion.img
              src="/Story/coffee-house.webp"
              alt="Warm interior of Wude Coffee House"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
              initial={{
                scale: 1.12,
              }}
              whileInView={{
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
            />

            {/* Image Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
            />
          </figure>

          {/* =================================================
              WUDE BRAND BADGE
              ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
            className="absolute -bottom-6 left-4 rounded-coffee-md bg-coffee-dark px-5 py-4 shadow-coffee-medium sm:left-6"
          >
            <span className="block font-display text-2xl tracking-tight text-white">
              WUDE
            </span>

            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em] text-warm-gold">
              Coffee House
            </span>
          </motion.div>

          {/* =================================================
              SECTION NUMBER
              ================================================= */}

          <motion.span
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
              delay: 0.7,
            }}
            aria-hidden="true"
            className="absolute right-4 top-4 font-display text-5xl text-white/30 sm:right-6 sm:top-6"
          >
            05
          </motion.span>
        </motion.div>

        {/* ===================================================
            STORY CONTENT
            =================================================== */}

        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={containerVariants}
          className="text-center lg:text-left"
        >
          {/* =================================================
              EYEBROW
              ================================================= */}

          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-copper"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee-muted sm:text-xs">
              Our Story
            </span>
          </motion.div>

          {/* =================================================
              HEADING
              ================================================= */}

          <motion.h2
            id="our-story-heading"
            variants={itemVariants}
            className="font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Built around
            <br />

            <span className="italic text-copper">
              good moments.
            </span>
          </motion.h2>

          {/* =================================================
              STORY TEXT
              ================================================= */}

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

          {/* =================================================
              DIVIDER
              ================================================= */}

          <motion.hr
            variants={itemVariants}
            className="mx-auto my-8 max-w-xl border-t border-coffee-dark/10 lg:mx-0"
          />

          {/* =================================================
              BRAND STATEMENT
              ================================================= */}

          <motion.blockquote
            variants={itemVariants}
            className="mx-auto max-w-xl font-display text-xl italic leading-relaxed text-coffee-dark sm:text-2xl lg:mx-0"
          >
            "Come for the coffee.
            <br />
            Stay for the connection."
          </motion.blockquote>

          {/* =================================================
              CTA
              ================================================= */}

          <motion.div
            variants={itemVariants}
            className="mt-9 flex justify-center lg:justify-start"
          >
            <NavLink
              to="/story"
              aria-label="Learn more about the story behind Wude Coffee House"
              className="group inline-flex items-center gap-3 rounded-coffee-md bg-coffee px-6 py-3.5 text-sm font-semibold text-coffee-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee-dark hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
            >
              <span>Our Story</span>

              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>
          </motion.div>
        </motion.article>
      </div>

      {/* =====================================================
          TORN SECTION EDGE
          ===================================================== */}

      <SectionEdge
        variant="torn"
        color="fill-coffee-bg"
        position="bottom"
      />
    </section>
  );
};

export default OurStory;