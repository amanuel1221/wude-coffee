import PropTypes from "prop-types";
import { motion } from "framer-motion";

const defaultGalleryImages = [
  {
    id: 1,
    image: "/Visit/image3.webp",
    label: "The Space",
    title: "A place to slow down.",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    id: 2,
    image: "/Visit/4.webp",
    label: "The Coffee Bar",
    title: "Where every cup begins.",
    className: "md:col-span-5",
  },
  {
    id: 3,
    image: "/Visit/111.webp",
    label: "Your Table",
    title: "Stay for a while.",
    className: "md:col-span-5",
  },
  {
    id: 4,
    image: "/Visit/image5.webp",
    label: "Outside",
    title: "Come as you are.",
    className: "md:col-span-4",
  },
  {
    id: 5,
    image: "/Visit/coffee-house.webp",
    label: "Little Details",
    title: "Made with intention.",
    className: "md:col-span-8",
  },
];

const VisitGallery = ({
  eyebrow = "Before You Arrive",
  title = "Get a feel for",
  italicTitle = "the place.",
  description = "A warm corner for your morning coffee, a table for conversations, and a space that makes staying a little longer feel easy.",
  images = defaultGalleryImages,
  footerPhrase = "We saved you a seat.",
}) => {
  return (
    <section
      aria-labelledby="visit-gallery-heading"
      className="overflow-hidden bg-coffee-dark px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl md:mb-16"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-warm-gold">
              {eyebrow}
            </span>
          </div>

          <h2
            id="visit-gallery-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {title}
            <br />
            <span className="italic text-warm-gold">{italicTitle}</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            {description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-[300px_300px_260px] lg:grid-rows-[360px_360px_300px]">
          {images.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Closing Footer Phrase */}
        {footerPhrase && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
          >
            <span aria-hidden="true" className="h-px w-8 bg-white/20" />
            <span className="font-display text-base italic text-white/50">
              {footerPhrase}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-white/20" />
          </motion.div>
        )}
      </div>
    </section>
  );
};

VisitGallery.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      image: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      className: PropTypes.string,
    })
  ),
  footerPhrase: PropTypes.string,
};

/* Reusable Gallery Item Component */
const GalleryItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative min-h-[320px] overflow-hidden rounded-coffee-xl md:min-h-0 ${
        item.className || ""
      }`}
    >
      {/* Background Image */}
      <img
        src={item.image}
        alt={`${item.label} - ${item.title}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Text Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-8">
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-warm-gold">
          {item.label}
        </span>
        <h3 className="mt-1 font-display text-2xl leading-tight text-white sm:text-3xl">
          {item.title}
        </h3>
      </div>
    </motion.div>
  );
};

GalleryItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    className: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default VisitGallery;