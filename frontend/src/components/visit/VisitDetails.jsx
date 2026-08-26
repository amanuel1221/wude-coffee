import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
  HiMapPin,
  HiClock,
  HiPhone,
  HiEnvelope,
  HiArrowRight,
} from "react-icons/hi2";
import { Link } from "react-router-dom";

const defaultHours = [
  { days: "Monday – Friday", time: "7:00 – 21:00" },
  { days: "Saturday", time: "8:00 – 22:00" },
  { days: "Sunday", time: "8:00 – 20:00" },
];

const VisitDetails = ({
  eyebrow = "Plan Your Visit",
  title = "Everything you need",
  italicTitle = "before you arrive.",
  address = {
    line1: "Wude Coffee",
    line2: "Your Street Name",
    line3: "Addis Ababa, Ethiopia",
  },
  openingHours = defaultHours,
  isOpenToday = true,
  contactInfo = {
    phone: "+251 00 000 0000",
    phoneHref: "tel:+251000000000",
    email: "hello@wudecoffee.com",
    emailHref: "mailto:hello@wudecoffee.com",
  },
  notice = "Hours and availability may change during holidays and special occasions. Follow us for the latest updates before making your trip.",
}) => {
  return (
    <section
      aria-labelledby="visit-details-heading"
      className="overflow-hidden bg-coffee-surface px-5 py-20 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-copper" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
              {eyebrow}
            </span>
          </div>

          <h2
            id="visit-details-heading"
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-coffee-dark sm:text-5xl md:text-6xl"
          >
            {title}
            <br />
            <span className="italic text-copper">{italicTitle}</span>
          </h2>
        </motion.div>

        {/* Details Grid */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-coffee-xl bg-coffee-dark/10 md:grid-cols-3">
          {/* Location Block */}
          <DetailBlock
            icon={<HiMapPin />}
            number="01"
            title="Find Us"
            delay={0}
          >
            <address className="not-italic leading-7">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
            </address>

            <a
              href="#location"
              className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold text-ethiopian-green focus:outline-none focus:ring-2 focus:ring-copper"
            >
              <span>Get directions</span>
              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </DetailBlock>

          {/* Opening Hours Block */}
          <DetailBlock
            icon={<HiClock />}
            number="02"
            title="Opening Hours"
            delay={0.1}
          >
            <div className="space-y-3">
              {openingHours.map((schedule, idx) => (
                <div key={idx} className="flex justify-between gap-5">
                  <span>{schedule.days}</span>
                  <span className="font-medium text-coffee-dark">
                    {schedule.time}
                  </span>
                </div>
              ))}
            </div>

            {isOpenToday && (
              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-ethiopian-green/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ethiopian-green">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-ethiopian-green"
                />
                <span>Open today</span>
              </div>
            )}
          </DetailBlock>

          {/* Contact Block */}
          <DetailBlock
            icon={<HiPhone />}
            number="03"
            title="Say Hello"
            delay={0.2}
          >
            <div className="space-y-4">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-ethiopian-green focus:outline-none focus:ring-2 focus:ring-copper"
              >
                <HiPhone aria-hidden="true" className="text-base" />
                <span>{contactInfo.phone}</span>
              </a>

              <a
                href={contactInfo.emailHref}
                className="flex items-center gap-3 transition-colors hover:text-ethiopian-green focus:outline-none focus:ring-2 focus:ring-copper"
              >
                <HiEnvelope aria-hidden="true" className="text-base" />
                <span>{contactInfo.email}</span>
              </a>
            </div>

            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold text-ethiopian-green focus:outline-none focus:ring-2 focus:ring-copper"
            >
              <span>Contact us</span>
              <HiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </DetailBlock>
        </div>

        {/* Small Note */}
        {notice && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex items-start gap-3 text-xs leading-6 text-coffee-muted"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-gold"
            />
            <p>{notice}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

VisitDetails.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  italicTitle: PropTypes.string,
  address: PropTypes.shape({
    line1: PropTypes.string.isRequired,
    line2: PropTypes.string.isRequired,
    line3: PropTypes.string.isRequired,
  }),
  openingHours: PropTypes.arrayOf(
    PropTypes.shape({
      days: PropTypes.string.isRequired,
      time: PropTypes.string.isRequired,
    })
  ),
  isOpenToday: PropTypes.bool,
  contactInfo: PropTypes.shape({
    phone: PropTypes.string.isRequired,
    phoneHref: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    emailHref: PropTypes.string.isRequired,
  }),
  notice: PropTypes.string,
};

/* Reusable Detail Block Component */
const DetailBlock = ({ icon, number, title, children, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group bg-coffee-bg p-7 transition-colors duration-500 hover:bg-coffee-white sm:p-8 md:min-h-[360px] md:p-10 lg:p-12"
    >
      {/* Number & Icon */}
      <div className="flex items-center justify-between">
        <span className="font-display text-sm italic text-coffee-muted/60">
          {number}
        </span>
        <div
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-ethiopian-green/10 text-lg text-ethiopian-green transition-all duration-500 group-hover:bg-ethiopian-green group-hover:text-white"
        >
          {icon}
        </div>
      </div>

      {/* Block Title */}
      <h3 className="mt-10 font-display text-3xl text-coffee-dark">
        {title}
      </h3>

      {/* Content */}
      <div className="mt-5 text-sm leading-6 text-coffee-muted">
        {children}
      </div>
    </motion.div>
  );
};

DetailBlock.propTypes = {
  icon: PropTypes.node.isRequired,
  number: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
};

export default VisitDetails;