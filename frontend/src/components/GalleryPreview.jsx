import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import SectionEdge from "./SectionEdge";

const galleryImages = [
  {
    image: "/6.webp",
    alt: "Handcrafted coffee being prepared at Wude Coffee House",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    image: "/Gallery/image2.webp",
    alt: "Traditional Ethiopian coffee experience at Wude Coffee House",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    image: "/Gallery/image3.webp",
    alt: "Friends sharing coffee and conversation at Wude Coffee House",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    image: "/Gallery/coffee-house.webp",
    alt: "Warm interior of Wude Coffee House",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    image: "/Gallery/image5.webp",
    alt: "Barista preparing a handcrafted coffee at Wude Coffee House",
    className: "md:col-span-2 md:row-span-1",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const GalleryPreview = () => {
  return (
    <section
      aria-labelledby="gallery-preview-heading"
      className="relative overflow-hidden bg-coffee-bg px-5 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-warm-gold/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          variants={containerVariants}
          className="mb-12 text-center md:mb-16"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-copper"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee-muted sm:text-xs">
              Wude Coffee House
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-copper"
            />
          </motion.div>

          {/* Heading */}
          <motion.h2
            id="gallery-preview-heading"
            variants={itemVariants}
            className="font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            A place made
            <br />
            <span className="italic text-copper">
              for good moments.
            </span>
          </motion.h2>

          {/* Short Description */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-lg text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8"
          >
            Coffee, conversation, and moments worth staying for.
          </motion.p>
        </motion.header>

        {/* Gallery */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          variants={containerVariants}
          aria-label="Wude Coffee House photo gallery"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[180px] md:grid-cols-4 md:gap-4"
        >
          {galleryImages.map((item, index) => (
            <motion.figure
              key={item.image}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-coffee-md ${item.className}`}
            >
              {/* Image */}
              <motion.img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[260px] w-full object-cover md:min-h-0"
                whileHover={{
                  scale: 1.06,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              />

              {/* Hover Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/25"
              />

              {/* Number */}
              <figcaption
                aria-hidden="true"
                className="absolute left-4 top-4 font-display text-lg text-white/0 transition-all duration-500 group-hover:text-white/80"
              >
                0{index + 1}
              </figcaption>

              {/* Arrow */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-coffee-dark opacity-0 shadow-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <HiArrowRight className="text-sm" />
              </div>
            </motion.figure>
          ))}
        </motion.div>

        {/* CTA */}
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
            amount: 0.5,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mt-12 flex justify-center md:mt-14"
        >
          <NavLink
            to="/gallery"
            aria-label="Explore the full Wude Coffee House gallery"
            className="group inline-flex items-center gap-3 rounded-coffee-md border border-coffee-dark/15 px-6 py-3.5 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:border-coffee hover:bg-coffee hover:text-coffee-white focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2"
          >
            <span>See More of Wude</span>

            <HiArrowRight
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </NavLink>
        </motion.div>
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

export default GalleryPreview;