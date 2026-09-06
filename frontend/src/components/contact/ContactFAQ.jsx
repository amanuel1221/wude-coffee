import PropTypes from "prop-types";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const defaultFaqs = [
  {
    key: "reservation",
  },
  {
    key: "opening",
  },
  {
    key: "ethiopianCoffee",
  },
  {
    key: "privateEvent",
  },
  {
    key: "takeaway",
  },
  {
    key: "contact",
  },
];

const ContactFAQ = ({
  eyebrow,
  title,
  italicTitle,
  description,
  faqs = defaultFaqs,
}) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(null);

  const translatedEyebrow = eyebrow || t("contactFaq.eyebrow");
  const translatedTitle = title || t("contactFaq.title");
  const translatedItalicTitle =
    italicTitle || t("contactFaq.italicTitle");
  const translatedDescription =
    description || t("contactFaq.description");

  const translatedFaqs = t("contactFaq.faqs", {
    returnObjects: true,
  });

  const getFaqContent = (faq) => {
    if (faq.key && translatedFaqs?.length) {
      const faqIndex = defaultFaqs.findIndex(
        (defaultFaq) => defaultFaq.key === faq.key
      );

      if (faqIndex !== -1 && translatedFaqs[faqIndex]) {
        return translatedFaqs[faqIndex];
      }
    }

    return {
      question: faq.question,
      answer: faq.answer,
    };
  };

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="overflow-hidden bg-coffee-white px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper">
              {translatedEyebrow}
            </span>

            <span aria-hidden="true" className="h-px w-8 bg-copper" />
          </div>

          <h2
            id="contact-faq-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {translatedTitle}
            <br />
            <span className="italic text-ethiopian-green">
              {translatedItalicTitle}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base">
            {translatedDescription}
          </p>
        </motion.div>

        <div className="border-t border-coffee-dark/10">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const contentId = `faq-answer-${index}`;
            const buttonId = `faq-button-${index}`;
            const content = getFaqContent(faq);

            return (
              <motion.div
                key={faq.key || faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="border-b border-coffee-dark/10"
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 sm:py-7"
                >
                  <span className={`font-display text-lg leading-snug transition-colors duration-300 sm:text-xl ${isOpen ? "text-ethiopian-green" : "text-coffee-dark"}`}>
                    {content.question}
                  </span>

                  <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-180 border-ethiopian-green bg-ethiopian-green text-white" : "border-coffee-dark/10 text-coffee-muted"}`}>
                    <HiChevronDown className="text-base" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={contentId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-6 pr-12 text-sm leading-7 text-coffee-muted sm:pb-7 sm:text-base">
                        {content.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

ContactFAQ.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  faqs: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      question: PropTypes.string,
      answer: PropTypes.string,
    })
  ),
};

export default ContactFAQ;