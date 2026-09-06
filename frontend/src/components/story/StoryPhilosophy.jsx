import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const defaultPrinciples = [
  { number: "01", key: "craft" },
  { number: "02", key: "connection" },
  { number: "03", key: "culture" },
];

const StoryPhilosophy = ({
  eyebrow,
  title,
  italicTitle,
  titleEnding,
  introDescription,
  principles = defaultPrinciples,
  bottomQuoteText,
  bottomQuoteItalicText,
}) => {
  const { t } = useTranslation();

  const translatedEyebrow = eyebrow || t("storyPhilosophy.eyebrow");
  const translatedTitle = title || t("storyPhilosophy.title");
  const translatedItalicTitle = italicTitle || t("storyPhilosophy.italicTitle");
  const translatedTitleEnding = titleEnding || t("storyPhilosophy.titleEnding");
  const translatedIntroDescription = introDescription || t("storyPhilosophy.introDescription");
  const translatedBottomQuoteText = bottomQuoteText || t("storyPhilosophy.bottomQuoteText");
  const translatedBottomQuoteItalicText = bottomQuoteItalicText || t("storyPhilosophy.bottomQuoteItalicText");

  return (
    <section aria-labelledby="story-philosophy-heading" className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-copper" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
                {translatedEyebrow}
              </span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <h2 id="story-philosophy-heading" className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl">
              {translatedTitle}{" "}
              <span className="italic text-copper">{translatedItalicTitle}</span>{" "}
              {translatedTitleEnding}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
              {translatedIntroDescription}
            </p>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-coffee-dark/10 md:mt-24">
          {principles.map((principle, index) => {
            const principleKey = principle.key || Object.keys(t("storyPhilosophy.principles", { returnObjects: true }))[index];
            const translationKey = `storyPhilosophy.principles.${principleKey}`;

            return (
              <motion.article key={principle.number || principleKey || index} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }} className="group grid gap-6 border-b border-coffee-dark/10 py-10 md:grid-cols-[100px_0.8fr_1.2fr] md:items-center md:gap-10 md:py-14 lg:grid-cols-[120px_0.8fr_1.2fr] lg:gap-16">
                <div>
                  <span className="block font-display text-3xl text-copper transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                    {principle.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-4xl text-coffee-dark transition-colors duration-300 group-hover:text-copper sm:text-5xl md:text-6xl">
                    {principle.key ? t(`${translationKey}.title`) : principle.title}
                  </h3>

                  <p className="mt-3 font-display text-base italic text-coffee-muted sm:text-lg">
                    {principle.key ? t(`${translationKey}.accent`) : principle.accent}
                  </p>
                </div>

                <div className="max-w-xl">
                  <p className="text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
                    {principle.key ? t(`${translationKey}.description`) : principle.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }} className="mt-16 max-w-3xl md:mt-24">
          <blockquote className="m-0 border-none p-0">
            <p className="font-display text-2xl leading-tight text-coffee-dark sm:text-3xl md:text-4xl">
              {translatedBottomQuoteText}{" "}
              <span className="italic text-copper">
                {translatedBottomQuoteItalicText}
              </span>
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

StoryPhilosophy.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  titleEnding: PropTypes.string,
  introDescription: PropTypes.string,
  principles: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.string.isRequired,
      key: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
      accent: PropTypes.string,
    })
  ),
  bottomQuoteText: PropTypes.string,
  bottomQuoteItalicText: PropTypes.string,
};

export default StoryPhilosophy;