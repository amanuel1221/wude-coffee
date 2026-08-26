import PropTypes from "prop-types";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi2";

const defaultFaqs = [
  {
    question: "Do I need a reservation to visit Wude?",
    answer:
      "Not at all. Walk-ins are always welcome. If you're planning something special or visiting with a larger group, feel free to contact us beforehand.",
  },
  {
    question: "What time does Wude open?",
    answer:
      "We're open every day from 7:00 AM to 9:00 PM. Opening hours may change during holidays or special events, so check with us before visiting.",
  },
  {
    question: "Do you serve Ethiopian coffee?",
    answer:
      "Yes. Ethiopian coffee is at the heart of Wude. We offer carefully prepared coffee inspired by Ethiopia's rich coffee culture and traditions.",
  },
  {
    question: "Can I host a private event at Wude?",
    answer:
      "We'd love to hear about it. Send us a message with the date, group size, and type of event, and our team can discuss the possibilities with you.",
  },
  {
    question: "Do you offer takeaway coffee and food?",
    answer:
      "Yes. Most of our coffee and food can be prepared for takeaway. Ask our team about what's available when you visit.",
  },
  {
    question: "How can I contact Wude?",
    answer:
      "You can call us, send an email, visit us in person, or use the contact form on this page. We'll be happy to hear from you.",
  },
];

const ContactFAQ = ({
  eyebrow = "Good To Know",
  title = "A few things",
  italicTitle = "you might wonder.",
  description = "Before you pick up the phone, here's a quick answer to some of the questions we hear most.",
  faqs = defaultFaqs,
}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="overflow-hidden bg-coffee-white px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          {/* Eyebrow Label */}
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper">
              {eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
          </div>

          {/* Heading */}
          <h2
            id="contact-faq-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {title}
            <br />
            <span className="italic text-ethiopian-green">{italicTitle}</span>
          </h2>

          {/* Body Paragraph */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-coffee-muted sm:text-base">
            {description}
          </p>
        </motion.div>

        {/* Accordion FAQ List */}
        <div className="border-t border-coffee-dark/10">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const contentId = `faq-answer-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <motion.div
                key={faq.question}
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
                  <span
                    className={`font-display text-lg leading-snug transition-colors duration-300 sm:text-xl ${
                      isOpen ? "text-ethiopian-green" : "text-coffee-dark"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-ethiopian-green bg-ethiopian-green text-white"
                        : "border-coffee-dark/10 text-coffee-muted"
                    }`}
                  >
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
                        {faq.answer}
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
      question: PropTypes.string.isRequired,
      answer: PropTypes.string.isRequired,
    })
  ),
};

export default ContactFAQ;