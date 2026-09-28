import PropTypes from "prop-types";
import { useEffect, useState, useCallback, memo } from "react";
import { motion } from "framer-motion";
import {
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiClock,
  HiArrowRight,
  HiCheckCircle,
  HiExclamationTriangle,
} from "react-icons/hi2";
import { useTranslation } from "react-i18next";

import { createMessage } from "../../api/message";

const DEFAULT_CONTACT_DETAILS = [
  {
    key: "phone",
    icon: <HiPhone aria-hidden="true" />,
    value: "+251 91 119 20891",
    href: "tel:+2519111920891",
  },
  {
    key: "email",
    icon: <HiEnvelope aria-hidden="true" />,
    value: "wudecoffee@gmail.com",
    href: "mailto:wudecoffee@gmail.com",
  },
  {
    key: "location",
    icon: <HiMapPin aria-hidden="true" />,
    value: "Bahir Dar, Ethiopia",
    href: "/visit",
  },
  {
    key: "hours",
    icon: <HiClock aria-hidden="true" />,
    value: "Mon – Sun · 7:00 – 21:00",
  },
];

const DEFAULT_SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/wudecoffee27" },
  { label: "Facebook", href: "https://www.facebook.com/Bahirdarcoffee" },
  { label: "TikTok", href: "https://www.tiktok.com/@wudecoffee21" },
];

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const InputField = memo(
  ({
    label,
    name,
    type,
    placeholder,
    value,
    onChange,
    autoComplete,
    optionalText,
    required = false,
    disabled = false,
  }) => {
    return (
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor={name} className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
            {label}{" "}
            {required ? (
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>

          {!required && (
            <span className="text-[9px] font-normal lowercase tracking-normal text-coffee-muted/70">
              ({optionalText})
            </span>
          )}
        </div>

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          className="w-full rounded-coffee-md border border-coffee-dark/15 bg-coffee-bg px-4 py-3.5 text-sm text-coffee-dark outline-none transition-all duration-300 placeholder:text-coffee-muted focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
    );
  }
);

InputField.displayName = "InputField";

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  autoComplete: PropTypes.string,
  optionalText: PropTypes.string.isRequired,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
};

const ContactItem = memo(({ icon, label, value, href }) => {
  const content = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 text-base text-ethiopian-green transition-all duration-300">
        {icon}
      </div>

      <div>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-coffee-muted">
          {label}
        </span>

        <span className="mt-1 block text-sm font-medium text-coffee-dark">
          {value}
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="group flex items-center gap-4 transition-transform duration-300 hover:translate-x-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
      >
        {content}
      </a>
    );
  }

  return <div className="flex items-center gap-4">{content}</div>;
});

ContactItem.displayName = "ContactItem";

ContactItem.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  href: PropTypes.string,
};

const ContactForm = ({
  eyebrow,
  title,
  italicTitle,
  description,
  contactDetails = DEFAULT_CONTACT_DETAILS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
}) => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const translatedEyebrow = eyebrow || t("contactForm.eyebrow");
  const translatedTitle = title || t("contactForm.title");
  const translatedItalicTitle =
    italicTitle || t("contactForm.italicTitle");
  const translatedDescription =
    description || t("contactForm.description");

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;

      setFormData((previous) => ({
        ...previous,
        [name]: value,
      }));

      if (error) {
        setError("");
      }
    },
    [error]
  );

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");
    setIsSubmitted(false);
    setIsSubmitting(true);

    try {
      const simulationDelay = new Promise((resolve) =>
        setTimeout(resolve, 5000)
      );

      const requestPromise = createMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      await Promise.all([requestPromise, simulationDelay]);

      setIsSubmitted(true);
      setFormData(INITIAL_FORM_DATA);
    } catch (submitError) {
      console.error("Contact form submission error:", submitError);

      setError(
        submitError.message || t("contactForm.error.fallback")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!isSubmitted) return;

    const timer = setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, [isSubmitted]);

  return (
    <section aria-labelledby="contact-form-heading" className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 xl:gap-28">
        <motion.div initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {translatedEyebrow}
            </span>
          </div>

          <h2 id="contact-form-heading" className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl">
            {translatedTitle}
            <br />
            <span className="italic text-copper">
              {translatedItalicTitle}
            </span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {translatedDescription}
          </p>

          <div className="mt-10 space-y-6">
            {contactDetails.map((item, index) => {
              const label = item.key
                ? t(`contactForm.contactDetails.${item.key}.label`)
                : item.label;

              return (
                <ContactItem
                  key={`${item.key || item.label}-${index}`}
                  icon={item.icon}
                  label={label}
                  value={item.value}
                  href={item.href}
                />
              );
            })}
          </div>

          {socialLinks.length > 0 && (
            <div className="mt-10">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                {t("contactForm.followWude")}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="rounded-full border border-coffee-dark/10 px-4 py-2 text-[10px] font-medium text-coffee-muted transition-all duration-300 hover:border-ethiopian-green hover:bg-ethiopian-green hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="rounded-coffee-xl bg-coffee-white p-6 shadow-coffee-soft sm:p-8 md:p-10 lg:p-12">
          <div className="mb-8">
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
              {t("contactForm.form.eyebrow")}
            </span>

            <h3 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
              {t("contactForm.form.title")}
            </h3>
          </div>

          {isSubmitted && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite" className="mb-6 flex items-start gap-3 rounded-xl border border-ethiopian-green/30 bg-ethiopian-green/10 px-4 py-3.5">
              <HiCheckCircle className="mt-0.5 shrink-0 text-xl text-ethiopian-green" aria-hidden="true" />

              <div>
                <p className="text-sm font-semibold text-ethiopian-green">
                  {t("contactForm.success.title")}
                </p>

                <p className="mt-1 text-xs leading-5 text-coffee-dark">
                  {t("contactForm.success.description")}
                </p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} role="alert" aria-live="assertive" className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5">
              <HiExclamationTriangle className="mt-0.5 shrink-0 text-xl text-red-600" aria-hidden="true" />

              <div>
                <p className="text-sm font-semibold text-red-700">
                  {t("contactForm.error.title")}
                </p>

                <p className="mt-1 text-xs font-medium leading-5 text-red-600">
                  {error}
                </p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label={t("contactForm.form.fullName")}
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t("contactForm.form.fullNamePlaceholder")}
                value={formData.name}
                onChange={handleChange}
                optionalText={t("contactForm.form.optional")}
                required
                disabled={isSubmitting}
              />

              <InputField
                label={t("contactForm.form.email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t("contactForm.form.emailPlaceholder")}
                value={formData.email}
                onChange={handleChange}
                optionalText={t("contactForm.form.optional")}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label={t("contactForm.form.phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t("contactForm.form.phonePlaceholder")}
                value={formData.phone}
                onChange={handleChange}
                optionalText={t("contactForm.form.optional")}
                disabled={isSubmitting}
              />

              <InputField
                label={t("contactForm.form.subject")}
                name="subject"
                type="text"
                placeholder={t("contactForm.form.subjectPlaceholder")}
                value={formData.subject}
                onChange={handleChange}
                optionalText={t("contactForm.form.optional")}
                disabled={isSubmitting}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="message" className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
                  {t("contactForm.form.message")}{" "}
                  <span className="text-red-500" aria-hidden="true">
                    *
                  </span>
                </label>
              </div>

              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder={t("contactForm.form.messagePlaceholder")}
                required
                disabled={isSubmitting}
                maxLength={3000}
                className="w-full resize-none rounded-coffee-md border border-coffee-dark/15 bg-coffee-bg px-4 py-3 text-sm text-coffee-dark outline-none transition-all duration-300 placeholder:text-coffee-muted focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10 disabled:cursor-not-allowed disabled:opacity-60"
              />

              <p className="mt-2 text-right text-[9px] text-coffee-muted">
                {t("contactForm.form.characterCount", {
                  count: formData.message.length,
                })}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[10px] leading-5 text-coffee-muted">
                {t("contactForm.form.responseTime")}
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>{t("contactForm.form.sending")}</span>
                  </>
                ) : isSubmitted ? (
                  <>
                    <HiCheckCircle aria-hidden="true" className="text-base" />
                    <span>{t("contactForm.form.delivered")}</span>
                  </>
                ) : (
                  <>
                    <span>{t("contactForm.form.sendMessage")}</span>

                    <HiArrowRight
                      aria-hidden="true"
                      className="text-base transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

ContactForm.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  description: PropTypes.string,
  contactDetails: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      icon: PropTypes.node.isRequired,
      label: PropTypes.string,
      value: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ),
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ),
};

export default ContactForm;