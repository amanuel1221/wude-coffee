import PropTypes from "prop-types";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiClock,
  HiArrowRight,
} from "react-icons/hi2";

const defaultContactDetails = [
  {
    icon: <HiPhone />,
    label: "Call us",
    value: "+251 00 000 0000",
    href: "tel:+251000000000",
  },
  {
    icon: <HiEnvelope />,
    label: "Email us",
    value: "hello@wudecoffee.com",
    href: "mailto:hello@wudecoffee.com",
  },
  {
    icon: <HiMapPin />,
    label: "Visit us",
    value: "Addis Ababa, Ethiopia",
    href: "/visit",
  },
  {
    icon: <HiClock />,
    label: "Opening hours",
    value: "Mon – Sun · 7:00 – 21:00",
  },
];

const defaultSocialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

const ContactForm = ({
  eyebrow = "Say Hello",
  title = "We'd love to",
  italicTitle = "hear from you.",
  description = "Whether you're planning a visit, asking about our coffee, or simply want to say hello, send us a message. We'll get back to you as soon as we can.",
  contactDetails = defaultContactDetails,
  socialLinks = defaultSocialLinks,
  onFormSubmit,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onFormSubmit) {
      onFormSubmit(formData);
    } else {
      console.log("Contact form submitted:", formData);
    }

    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="overflow-hidden bg-coffee-bg px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 xl:gap-28">
        {/* Contact Information Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow Header */}
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {eyebrow}
            </span>
          </div>

          {/* Title */}
          <h2
            id="contact-form-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {title}
            <br />
            <span className="italic text-copper">{italicTitle}</span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-md text-sm leading-7 text-coffee-muted sm:text-base sm:leading-8">
            {description}
          </p>

          {/* Contact Details List */}
          <div className="mt-10 space-y-6">
            {contactDetails.map((item, index) => (
              <ContactItem
                key={index}
                icon={item.icon}
                label={item.label}
                value={item.value}
                href={item.href}
              />
            ))}
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="mt-10">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-coffee-muted">
                Follow Wude
              </p>
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="rounded-full border border-coffee-dark/10 px-4 py-2 text-[10px] font-medium text-coffee-muted transition-all duration-300 hover:border-ethiopian-green hover:bg-ethiopian-green hover:text-white focus:outline-none focus:ring-2 focus:ring-copper"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Interactive Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-coffee-xl bg-coffee-white p-6 shadow-coffee-soft sm:p-8 md:p-10 lg:p-12"
        >
          <div className="mb-8">
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-copper">
              Send a message
            </span>
            <h3 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
              What's on your mind?
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label="Full Name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <InputField
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="+251 ..."
                value={formData.phone}
                onChange={handleChange}
              />
              <InputField
                label="Subject"
                name="subject"
                type="text"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what's on your mind..."
                required
                className="w-full resize-none rounded-coffee-md border border-coffee-dark/10 bg-coffee-bg px-4 py-3 text-sm text-coffee-dark outline-none transition-all duration-300 placeholder:text-coffee-muted/50 focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[10px] leading-5 text-coffee-muted">
                We usually respond within one business day.
              </p>

              <button
                type="submit"
                disabled={isSubmitted}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-coffee-md bg-ethiopian-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-coffee-dark focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                <span>{isSubmitted ? "Message Sent ✓" : "Send Message"}</span>
                {!isSubmitted && (
                  <HiArrowRight
                    aria-hidden="true"
                    className="text-base transition-transform duration-300 group-hover:translate-x-1"
                  />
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
      icon: PropTypes.node.isRequired,
      label: PropTypes.string.isRequired,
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
  onFormSubmit: PropTypes.func,
};

/* Reusable Form Input Component */
const InputField = ({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required = false,
}) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-coffee-muted"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-coffee-md border border-coffee-dark/10 bg-coffee-bg px-4 py-3.5 text-sm text-coffee-dark outline-none transition-all duration-300 placeholder:text-coffee-muted/50 focus:border-ethiopian-green focus:ring-2 focus:ring-ethiopian-green/10"
      />
    </div>
  );
};

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  required: PropTypes.bool,
};

/* Reusable Contact Item Component */
const ContactItem = ({ icon, label, value, href }) => {
  const content = (
    <>
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ethiopian-green/10 text-base text-ethiopian-green transition-all duration-300"
      >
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
        className="group flex items-center gap-4 transition-all duration-300 hover:translate-x-1 focus:outline-none focus:ring-2 focus:ring-copper"
      >
        {content}
      </a>
    );
  }

  return <div className="flex items-center gap-4">{content}</div>;
};

ContactItem.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  href: PropTypes.string,
};

export default ContactForm;