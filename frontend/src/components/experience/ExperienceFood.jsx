import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

const defaultFoodFeatures = [
  {
    number: "01",
    title: "Something to start",
    description:
      "Warm breakfasts and familiar Ethiopian favorites made for slow mornings and good conversation.",
    image: "/Experiance/11.webp",
  },
  {
    number: "02",
    title: "Something to share",
    description:
      "Comforting plates and house favorites designed to bring people around the table.",
    image: "/Experiance/8.webp",
  },
  {
    number: "03",
    title: "Something sweet",
    description:
      "A little sweetness to finish the moment, paired naturally with your favorite cup.",
    image: "/Experiance/6.webp",
  },
];

const ExperienceFood = ({
  features = defaultFoodFeatures,
  menuPath = "/menu",
}) => {
  return (
    <section
      aria-labelledby="experience-food-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid gap-6 md:grid-cols-[0.7fr_1.3fr] md:items-end md:gap-12"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              From Our Kitchen
            </span>
          </div>

          <div>
            <h2
              id="experience-food-heading"
              className="max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Good coffee deserves
              <br />
              <span className="italic text-copper">
                something good beside it.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
              Our kitchen brings together comforting flavors, familiar favorites,
              and simple food made to complement the coffee and the moment.
            </p>
          </div>
        </motion.header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-coffee-xl bg-coffee-surface">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  initial={{ scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1 }}
                  className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-coffee-bg/90 backdrop-blur-sm">
                  <span className="font-display text-sm text-coffee-dark">
                    {item.number}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-2xl text-coffee-dark sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-coffee-muted sm:leading-8">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
          className="relative mt-20 overflow-hidden rounded-coffee-xl bg-coffee-surface px-6 py-12 text-center sm:px-10 sm:py-16 md:mt-28 md:px-16 md:py-20"
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-48 w-48 rounded-full border border-copper/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full border border-copper/10"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper">
              Made for the table
            </span>

            <h3 className="mt-5 font-display text-3xl leading-tight text-coffee-dark sm:text-4xl md:text-5xl">
              Come hungry.
              <br />
              <span className="italic text-copper">
                Leave with a good memory.
              </span>
            </h3>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-coffee-muted">
              Whether you're stopping by for breakfast, sharing a plate with
              friends, or pairing something sweet with your coffee, there is
              always room for one more moment.
            </p>

            <div className="mt-8">
              <Link
                to={menuPath}
                aria-label="Explore the full food menu"
                className="group inline-flex items-center gap-3 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-ethiopian-green focus:ring-offset-2 focus:ring-offset-coffee-surface"
              >
                <span>Explore the menu</span>
                <HiArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceFood.propTypes = {
  features: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    })
  ),
  menuPath: PropTypes.string,
};

export default ExperienceFood;