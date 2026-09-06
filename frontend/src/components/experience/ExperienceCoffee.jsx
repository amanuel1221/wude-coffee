import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const defaultCoffeeSteps = [
  {
    number: "01",
    key: "bean",
  },
  {
    number: "02",
    key: "craft",
  },
  {
    number: "03",
    key: "moment",
  },
];

const ExperienceCoffee = ({
  steps = defaultCoffeeSteps,
  menuPath = "/menu",
}) => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="experience-coffee-heading" className="overflow-hidden bg-coffee-dark px-5 py-20 text-white sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-warm-gold" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
                {t("experienceCoffee.eyebrow")}
              </span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <h2 id="experience-coffee-heading" className="max-w-4xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {t("experienceCoffee.titleFirst")}
              <br />
              <span className="italic text-warm-gold">
                {t("experienceCoffee.titleHighlight")}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
              {t("experienceCoffee.description")}
            </p>
          </motion.div>
        </header>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1 }} className="relative mt-14 overflow-hidden rounded-coffee-xl sm:mt-16 md:mt-20">
          <motion.img src="/Experiance/image2.webp" alt={t("experienceCoffee.imageAlt")} loading="lazy" decoding="async" initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: "easeOut" }} className="aspect-[16/9] h-full w-full object-cover md:aspect-[21/9]" />

          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 md:bottom-10 md:left-10">
            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">
              {t("experienceCoffee.imageLabel")}
            </span>

            <p className="mt-2 font-display text-2xl text-white sm:text-3xl">
              {t("experienceCoffee.imageCaption")}
            </p>
          </div>
        </motion.div>

        <div className="mt-16 grid border-t border-white/10 md:grid-cols-3">
          {steps.map((step, index) => {
            const stepKey = step.key;
            const translationKey = `experienceCoffee.steps.${stepKey}`;

            return (
              <motion.article key={step.number || stepKey || index} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: index * 0.12 }} className="border-b border-white/10 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <span className="font-display text-sm text-warm-gold">
                  {step.number}
                </span>

                <h3 className="mt-5 font-display text-3xl text-white sm:text-4xl">
                  {stepKey ? t(`${translationKey}.title`) : step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50 sm:leading-8">
                  {stepKey ? t(`${translationKey}.description`) : step.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="mt-12 md:mt-16">
          <Link to={menuPath} aria-label={t("experienceCoffee.menuAriaLabel")} className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors duration-300 hover:text-warm-gold focus:outline-none focus:ring-2 focus:ring-warm-gold focus:ring-offset-2 focus:ring-offset-coffee-dark">
            <span>{t("experienceCoffee.menuButton")}</span>

            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-warm-gold group-hover:bg-warm-gold group-hover:text-coffee-dark">
              <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

ExperienceCoffee.propTypes = {
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      key: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    })
  ),
  menuPath: PropTypes.string,
};

export default ExperienceCoffee;