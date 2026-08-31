import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowRight, HiChevronDown } from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const heroSlides = [
  {
    desktopImage: "/6.webp",
    mobileImage: "/9.webp",
    alt: "Authentic Ethiopian coffee ritual featuring coffee beans and brewing equipment",
    eyebrow: "Ethiopian Coffee",
    title: "Rooted in tradition.",
    description: "Ethiopian coffee. Made slowly. Shared freely.",
    primaryCta: "Explore Menu",
    primaryLink: "/menu",
  },

  {
    desktopImage: "/Hero/image2.webp",
    mobileImage: "/Hero/image2.webp",
    alt: "Freshly brewed espresso and handcrafted coffee drinks at Wude Coffee House",
    eyebrow: "Crafted Daily",
    title: "Made for slow moments.",
    description: "Good coffee. Good food. Good company.",
    primaryCta: "Explore Menu",
    primaryLink: "/menu",
  },

  {
    desktopImage: "/Hero/image3.webp",
    mobileImage: "/Hero/image3.webp",
    alt: "Guests enjoying the warm atmosphere at Wude Coffee House",
    eyebrow: "The Wude Experience",
    title: "More than a cup.",
    description: "Come in. Slow down. Stay awhile.",
    primaryCta: "Visit Us",
    primaryLink: "/visit",
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-screen overflow-hidden bg-coffee-dark"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ====================================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide}
          initial={{
            opacity: 0,
            scale: 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1.05,
          }}
          exit={{
            opacity: 0,
            scale: 1,
          }}
          transition={{
            opacity: {
              duration: 1.4,
              ease: "easeInOut",
            },
            scale: {
              duration: 8,
              ease: "linear",
            },
          }}
          className="absolute inset-0 overflow-hidden"
        >
          <picture className="block h-full w-full">
            {/* Mobile / Tablet */}
            <source
              media="(max-width: 1023px)"
              srcSet={slide.mobileImage}
            />

            {/* Desktop */}
            <img
              src={slide.desktopImage}
              alt={slide.alt}
              decoding="async"
              fetchPriority={activeSlide === 0 ? "high" : "low"}
              className="h-full w-full object-cover"
            />
          </picture>
        </motion.div>
      </AnimatePresence>

      {/* =====================================================
          IMAGE OVERLAYS
      ====================================================== */}

      {/* Overall darkness */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/25"
      />

      {/* Desktop text contrast */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/60
          via-black/25
          to-transparent
        "
      />

      {/* Mobile text contrast */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/65
          via-black/20
          to-transparent
          lg:hidden
        "
      />

      {/* Bottom cinematic fade */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-x-0
          bottom-0
          h-1/2
          bg-gradient-to-t
          from-black/55
          to-transparent
        "
      />

      {/* =====================================================
          HERO CONTENT
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          flex-col
          justify-end
          px-5
          pb-16
          pt-32
          text-center

          sm:px-6
          sm:pb-20

          md:px-8

          lg:px-10
          lg:pb-20
          lg:text-left
        "
      >
        {/* =================================================
            SLIDE CONTENT
        ================================================== */}

        <div className="mx-auto w-full max-w-3xl lg:mx-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* =========================================
                  EYEBROW
              ========================================== */}

              <div
                className="
                  mb-5
                  flex
                  items-center
                  justify-center
                  gap-3
                  lg:justify-start
                "
              >
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-warm-gold/80"
                />

                <span
                  className="
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.35em]
                    text-white/80
                    sm:text-[11px]
                  "
                >
                  {slide.eyebrow}
                </span>
              </div>

              {/* =========================================
                  MAIN HEADING
              ========================================== */}

              <h1
                id="hero-heading"
                className="
                  mx-auto
                  w-full
                  max-w-none
                  whitespace-nowrap
                  font-display
                  text-[2.8rem]
                  font-medium
                  leading-none
                  tracking-[-0.035em]
                  text-white

                  sm:text-5xl

                  md:text-6xl

                  lg:mx-0
                  lg:text-[4.5rem]

                  xl:text-[5.5rem]
                "
              >
                {slide.title}
              </h1>

              {/* =========================================
                  DESCRIPTION
              ========================================== */}

              <p
                className="
                  mx-auto
                  mt-6
                  max-w-sm
                  text-sm
                  font-normal
                  leading-6
                  text-white/75

                  sm:text-base
                  sm:leading-7

                  lg:mx-0
                "
              >
                {slide.description}
              </p>

              {/* =========================================
                  CTA
              ========================================== */}

              <div
                className="
                  mt-8
                  flex
                  justify-center
                  lg:justify-start
                "
              >
                <NavLink
                  to={slide.primaryLink}
                  className="
                    group
                    inline-flex
                    items-center
                    justify-center
                    gap-3
                    rounded-coffee-md
                    bg-ethiopian-green
                    px-7
                    py-3.5
                    text-sm
                    font-semibold
                    text-coffee-white
                    shadow-coffee-soft
                    transition-all
                    duration-300

                    hover:bg-coffee-dark
                    hover:shadow-coffee-medium

                    focus:outline-none
                    focus:ring-2
                    focus:ring-warm-gold
                    focus:ring-offset-2
                    focus:ring-offset-coffee-dark
                  "
                >
                  <span>{slide.primaryCta}</span>

                  <HiArrowRight
                    aria-hidden="true"
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </NavLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =================================================
            SLIDE CONTROLS
        ================================================== */}

        <div
          className="
            mt-12
            flex
            flex-col
            items-center
            justify-center
            gap-4
            border-t
            border-white/20
            pt-5

            sm:flex-row
            sm:justify-between

            lg:items-end
          "
        >
          {/* Slide Counter */}

          <div
            className="flex items-center gap-3"
            aria-live="polite"
          >
            <span className="font-display text-sm text-white">
              {String(activeSlide + 1).padStart(2, "0")}
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-white/40"
            />

            <span className="text-[10px] text-white/50">
              {String(heroSlides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Slide Indicators */}

          <div
            role="tablist"
            aria-label="Hero slide selection"
            className="flex items-center gap-2"
          >
            {heroSlides.map((item, index) => (
              <button
                key={item.desktopImage}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Go to slide ${index + 1}: ${item.eyebrow}`}
                onClick={() => setActiveSlide(index)}
                className="
                  group
                  py-2
                  focus:outline-none
                  focus:ring-2
                  focus:ring-warm-gold
                "
              >
                <span
                  className={`
                    block
                    h-px
                    transition-all
                    duration-500

                    ${
                      activeSlide === index
                        ? "w-12 bg-warm-gold"
                        : "w-5 bg-white/40 group-hover:bg-white/70"
                    }
                  `}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
          duration: 1,
        }}
        aria-hidden="true"
        className="
          absolute
          bottom-8
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          gap-1
          text-white/60

          lg:flex
        "
      >
        <span
          className="
            text-[9px]
            uppercase
            tracking-[0.3em]
          "
        >
          Scroll
        </span>

        <HiChevronDown className="animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;