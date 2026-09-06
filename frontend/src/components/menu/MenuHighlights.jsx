import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const defaultHighlights = [
  {
    id: 1,
    image: "/Menu/highlights/1.webp",
    translationKey: "coffee",
  },
  {
    id: 2,
    image: "/Menu/highlights/2.webp",
    translationKey: "breakfast",
  },
  {
    id: 3,
    image: "/Menu/highlights/3.webp",
    translationKey: "special",
  },
  {
    id: 4,
    image: "/Menu/highlights/4.webp",
    translationKey: "fresh",
  },
];

const MenuHighlights = ({
  highlights = defaultHighlights,
  autoPlayInterval = 7000,
}) => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);

  const isDefaultHighlights = highlights === defaultHighlights;

  useEffect(() => {
    if (!highlights || highlights.length === 0) return;

    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % highlights.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [highlights, autoPlayInterval]);

  useEffect(() => {
    if (activeSlide >= highlights.length) {
      setActiveSlide(0);
    }
  }, [activeSlide, highlights.length]);

  if (!highlights || highlights.length === 0) return null;

  const slide = highlights[activeSlide];

  const getSlideContent = (item) => {
    if (isDefaultHighlights && item.translationKey) {
      const baseKey = `menuHighlights.highlights.${item.translationKey}`;

      return {
        category: t(`${baseKey}.category`),
        title: t(`${baseKey}.title`),
        description: t(`${baseKey}.description`),
      };
    }

    return {
      category: item.category,
      title: item.title,
      description: item.description,
    };
  };

  const slideContent = getSlideContent(slide);

  return (
    <section
      aria-labelledby="menu-highlights-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {t("menuHighlights.eyebrow")}
            </span>

            <h2
              id="menu-highlights-heading"
              className="mt-3 max-w-xl font-display text-4xl leading-tight text-coffee-dark sm:text-5xl lg:text-6xl"
            >
              {t("menuHighlights.titleFirst")}
              <span className="italic text-copper"> {t("menuHighlights.titleHighlight")}</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-coffee-muted md:pb-1">
            {t("menuHighlights.description")}
          </p>
        </header>

        <div className="relative min-h-[560px] overflow-hidden rounded-coffee-xl bg-coffee-dark sm:min-h-[600px] md:min-h-[650px] lg:min-h-[680px]">
          <AnimatePresence mode="sync">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: 7, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <img
                src={slide.image}
                alt={slideContent.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div aria-hidden="true" className="absolute inset-0 bg-black/15" />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent"
          />

          <div className="relative z-10 flex h-full min-h-[560px] flex-col justify-end p-6 sm:min-h-[600px] sm:p-8 md:min-h-[650px] md:p-12 lg:min-h-[680px] lg:p-16">
            <AnimatePresence mode="wait">
              <motion.article
                key={slide.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/75">
                    {slideContent.category}
                  </span>
                </div>

                <h3 className="max-w-xl font-display text-4xl leading-[1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  {slideContent.title}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                  {slideContent.description}
                </p>

                <a
                  href="/menu"
                  className="group mt-7 inline-flex items-center gap-2 border-b border-white/40 pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-warm-gold hover:text-warm-gold focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark"
                >
                  <span>{t("menuHighlights.exploreMenu")}</span>

                  <HiArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </motion.article>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between border-t border-white/20 pt-5 sm:mt-12">
              <div
                aria-live="polite"
                aria-atomic="true"
                className="flex items-center gap-3"
              >
                <span className="font-display text-sm text-white">
                  0{activeSlide + 1}
                </span>

                <span aria-hidden="true" className="h-px w-8 bg-white/30" />

                <span className="text-[10px] text-white/50">
                  0{highlights.length}
                </span>
              </div>

              <div
                role="tablist"
                aria-label={t("menuHighlights.highlightSlides")}
                className="flex items-center gap-2"
              >
                {highlights.map((item, index) => {
                  const isActive = activeSlide === index;
                  const itemContent = getSlideContent(item);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={t("menuHighlights.goToHighlight", {
                        number: index + 1,
                        category: itemContent.category,
                      })}
                      onClick={() => setActiveSlide(index)}
                      className="group py-2 focus:outline-none focus:ring-2 focus:ring-warm-gold"
                    >
                      <span
                        className={`block h-px transition-all duration-500 ${
                          isActive
                            ? "w-12 bg-warm-gold"
                            : "w-5 bg-white/40 group-hover:bg-white/70"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

MenuHighlights.propTypes = {
  highlights: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      image: PropTypes.string.isRequired,
      translationKey: PropTypes.string,
      category: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    })
  ),
  autoPlayInterval: PropTypes.number,
};

export default MenuHighlights;