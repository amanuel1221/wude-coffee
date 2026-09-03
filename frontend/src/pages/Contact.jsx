import { lazy, Suspense } from "react";
import ContactHero from "../components/contact/ContactHero";
import SEO from "../components/SEO";

const ContactForm = lazy(() => import("../components/contact/ContactForm"));
const ContactFAQ = lazy(() => import("../components/contact/ContactFAQ"));
const ContactCTA = lazy(() => import("../components/contact/ContactCTA"));

const SectionFallback = () => (
  <div
    aria-hidden="true"
    className="flex min-h-[300px] items-center justify-center bg-coffee-bg"
  >
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-coffee-dark/20 border-t-ethiopian-green" />
  </div>
);

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact Wude Coffee"
        description="Get in touch with Wude Coffee in Bahir Dar, Ethiopia. Send us a message, ask a question, or connect with our coffee house."
        keywords="contact Wude Coffee, Wude Coffee contact, Wude Coffee Bahir Dar, coffee shop Bahir Dar, Ethiopian coffee house, coffee Ethiopia"
        url="/contact"
        image="/wude-og.jpg"
      />

      <main>
        <ContactHero />

        <Suspense fallback={<SectionFallback />}>
          <ContactForm />
          <ContactFAQ />
          <ContactCTA />
        </Suspense>
      </main>
    </>
  );
};

export default Contact;