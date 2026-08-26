import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowRight, HiChevronDown } from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const heroSlides = [
  {
    image: "/Hero/image1.webp",
    alt: "Authentic Ethiopian coffee ritual featuring coffee beans and brewing equipment",
    eyebrow: "Ethiopian Coffee",
    title: "Rooted in",
    highlight: "tradition.",
    description:
      "A modern coffee house inspired by the birthplace of coffee.",
    primaryCta: "Explore Menu",
    primaryLink: "/menu",
    secondaryCta: "Our Story",
    secondaryLink: "/story",
  },
  {
    image: "/Hero/image2.webp",
    alt: "Freshly brewed espresso and handcrafted coffee drinks at Wude Coffee House",
    eyebrow: "Crafted Daily",
    title: "Made for",
    highlight: "slow moments.",
    description:
      "Carefully prepared coffee, thoughtful food, and time worth sharing.",
    primaryCta: "Explore Menu",
    primaryLink: "/menu",
    secondaryCta: "Our Story",
    secondaryLink: "/story",
  },
  {
    image: "/Hero/image3.webp",
    alt: "Guests experiencing the warm atmosphere at Wude Coffee House",
    eyebrow: "The Wude Experience",
    title: "More than",
    highlight: "a cup.",
    description:
      "Come together, take a breath, and experience coffee differently.",
    primaryCta: "Visit Us",
    primaryLink: "/visit",
    secondaryCta: "Our Story",
    secondaryLink: "/story",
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
      className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-coffee-dark pt-20 md:min-h-[calc(100vh-6rem)] md:pt-24"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{
            opacity: { duration: 1.4, ease: "easeInOut" },
            scale: { duration: 8, ease: "linear" },
          }}
          className="absolute inset-0 overflow-hidden"
        >
          <img
            src={slide.image}
            alt={slide.alt}
            decoding="async"
            fetchPriority={activeSlide === 0 ? "high" : "low"}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div aria-hidden="true" className="absolute inset-0 bg-black/10" />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-center px-5 pb-16 pt-20 text-center sm:px-6 md:px-8 md:pb-20 lg:min-h-[calc(100vh-6rem)] lg:justify-end lg:px-10 lg:pb-20 lg:pt-24 lg:text-left">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
                <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80 sm:text-xs">
                  {slide.eyebrow}
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mx-auto max-w-xl font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:mx-0 lg:text-8xl"
              >
                {slide.title}
                <br />
                <span className="italic text-warm-gold">
                  {slide.highlight}
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/75 sm:text-base sm:leading-7 lg:mx-0">
                {slide.description}
              </p>

              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <NavLink
                  to={slide.primaryLink}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md bg-coffee px-6 py-3.5 text-sm font-semibold text-coffee-white shadow-coffee-soft transition-all duration-300 hover:bg-coffee-dark hover:shadow-coffee-medium focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
                >
                  <span>{slide.primaryCta}</span>
                  <HiArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </NavLink>

                <NavLink
                  to={slide.secondaryLink}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-coffee-dark focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark sm:w-auto"
                >
                  <span>{slide.secondaryCta}</span>
                  <HiArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </NavLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/20 pt-5 sm:flex-row sm:justify-between lg:items-end">
          <div className="flex items-center gap-3" aria-live="polite">
            <span className="font-display text-sm text-white">
              0{activeSlide + 1}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-white/40" />
            <span className="text-[10px] text-white/50">
              0{heroSlides.length}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Hero slide selection"
            className="flex items-center gap-2"
          >
            {heroSlides.map((s, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Go to slide ${index + 1}: ${s.eyebrow}`}
                onClick={() => setActiveSlide(index)}
                className="group py-2 focus:outline-none focus:ring-2 focus:ring-warm-gold"
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    activeSlide === index
                      ? "w-12 bg-warm-gold"
                      : "w-5 bg-white/40 group-hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/60 lg:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <HiChevronDown className="animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;