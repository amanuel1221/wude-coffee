import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const defaultGalleryImages = [
  {
    id: 1,
    image: "/Experiance/222.webp",
    key: "firstPour",
    size: "large",
  },
  {
    id: 2,
    image: "/Experiance/7.webp",
    key: "madeWithCare",
    size: "small",
  },
  {
    id: 3,
    image: "/Experiance/6.webp",
    key: "aroundTheTable",
    size: "small",
  },
  {
    id: 4,
    image: "/Experiance/8.webp",
    key: "ethiopianRoots",
    size: "wide",
  },
  {
    id: 5,
    image: "/Experiance/111.webp",
    key: "quietMoment",
    size: "small",
  },
];

const ExperienceGallery = ({
  images = defaultGalleryImages,
  visitPath = "/visit",
}) => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="experience-gallery-heading" className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="mb-14 max-w-3xl md:mb-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {t("experienceGallery.eyebrow")}
            </span>
          </div>

          <h2 id="experience-gallery-heading" className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl">
            {t("experienceGallery.titleFirst")}
            <br />
            <span className="italic text-copper">
              {t("experienceGallery.titleHighlight")}
            </span>
          </h2>
        </motion.header>

        <div className="hidden gap-5 md:grid md:grid-cols-12 md:grid-rows-[280px_280px_240px] lg:grid-rows-[340px_340px_280px]">
          {images[0] && (
            <GalleryImage item={images[0]} className="col-span-7 row-span-2" delay={0} />
          )}

          {images[1] && (
            <GalleryImage item={images[1]} className="col-span-5 row-span-1" delay={0.1} />
          )}

          {images[2] && (
            <GalleryImage item={images[2]} className="col-span-5 row-span-1" delay={0.2} />
          )}

          {images[3] && (
            <GalleryImage item={images[3]} className="col-span-8 row-span-1" delay={0.3} />
          )}

          {images[4] && (
            <GalleryImage item={images[4]} className="col-span-4 row-span-1" delay={0.4} />
          )}
        </div>

        <div className="grid gap-4 md:hidden">
          {images.map((item, index) => (
            <GalleryImage key={item.id} item={item} className="aspect-[4/5]" delay={index * 0.1} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="mt-16 flex flex-col items-center text-center md:mt-24">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper">
            {t("experienceGallery.bottomEyebrow")}
          </span>

          <h3 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-coffee-dark sm:text-4xl md:text-5xl">
            {t("experienceGallery.bottomTitleFirst")}
            <br />
            <span className="italic text-copper">
              {t("experienceGallery.bottomTitleHighlight")}
            </span>
          </h3>

          <Link to={visitPath} aria-label={t("experienceGallery.visitAriaLabel")} className="group mt-8 inline-flex items-center gap-3 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-ethiopian-green focus:ring-offset-2 focus:ring-offset-coffee-bg">
            <span>{t("experienceGallery.visitButton")}</span>

            <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
              <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceGallery.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      image: PropTypes.string.isRequired,
      key: PropTypes.string,
      title: PropTypes.string,
      size: PropTypes.string,
    })
  ),
  visitPath: PropTypes.string,
};

const GalleryImage = ({ item, className = "", delay = 0 }) => {
  const { t } = useTranslation();

  const translatedTitle = item.key
    ? t(`experienceGallery.images.${item.key}`)
    : item.title;

  return (
    <motion.figure initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }} className={`group relative overflow-hidden rounded-coffee-xl bg-coffee-surface ${className}`}>
      <img src={item.image} alt={translatedTitle} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />

      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/60">
          {t("experienceGallery.imageLabel")}
        </span>

        <p className="mt-1 font-display text-xl text-white sm:text-2xl">
          {translatedTitle}
        </p>
      </figcaption>
    </motion.figure>
  );
};

GalleryImage.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired,
    key: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
};

export default ExperienceGallery;