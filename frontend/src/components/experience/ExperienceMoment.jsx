import PropTypes from "prop-types";
import { motion } from "framer-motion";

const defaultMoments = [
  {
    number: "01",
    title: "Morning",
    subtitle: "Start slowly.",
    description:
      "The first coffee of the day deserves a little time. Settle in, breathe, and let the morning begin naturally.",
    image: "/Experiance/2.webp",
  },
  {
    number: "02",
    title: "Afternoon",
    subtitle: "Stay a little longer.",
    description:
      "Meet a friend, share something from the kitchen, or simply enjoy a quiet afternoon with a carefully prepared cup.",
    image: "/Experiance/3.webp",
  },
  {
    number: "03",
    title: "Evening",
    subtitle: "Make it a moment.",
    description:
      "As the day slows down, Wude becomes a place for conversation, connection, and the simple pleasure of being together.",
    image: "/Experiance/4.webp",
  },
];

const ExperienceMoment = ({ moments = defaultMoments }) => {
  return (
    <section
      aria-labelledby="experience-moment-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              The Wude Moment
            </span>
          </div>

          <h2
            id="experience-moment-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
          >
            There is no need
            <br />
            <span className="italic text-copper">to rush a good thing.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            Wude changes with the day. From the quiet beginning of the morning
            to conversations that carry into the evening, every visit can have
            its own rhythm.
          </p>
        </motion.header>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32 lg:mt-32 lg:space-y-40">
          {moments.map((moment, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <motion.article
                key={moment.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24 ${
                  isReversed ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative overflow-hidden rounded-coffee-xl">
                  <motion.img
                    src={moment.image}
                    alt={`${moment.title} at Wude`}
                    loading="lazy"
                    decoding="async"
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-md sm:left-6 sm:top-6">
                    <span className="font-display text-sm text-white">
                      {moment.number}
                    </span>
                  </div>
                </div>

                <div
                  className={`max-w-xl ${
                    isReversed ? "md:justify-self-end" : ""
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
                    {moment.number} / Wude
                  </span>

                  <h3 className="mt-4 font-display text-5xl leading-none text-coffee-dark sm:text-6xl md:text-7xl">
                    {moment.title}
                  </h3>

                  <p className="mt-3 font-display text-xl italic text-copper sm:text-2xl">
                    {moment.subtitle}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-6 h-px w-12 bg-coffee-dark/15"
                  />

                  <p className="mt-6 text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
                    {moment.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-20 max-w-3xl text-center md:mt-32"
        >
          <blockquote className="m-0 p-0 border-none">
            <span
              aria-hidden="true"
              className="font-display text-5xl leading-none text-copper/40"
            >
              “
            </span>
            <p className="-mt-2 font-display text-2xl leading-tight text-coffee-dark sm:text-3xl md:text-4xl">
              Sometimes the best part of the day is simply having somewhere
              good to be.
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceMoment.propTypes = {
  moments: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      subtitle: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    })
  ),
};

export default ExperienceMoment;