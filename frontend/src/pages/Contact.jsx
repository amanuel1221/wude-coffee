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
        description="Get in touch with Wude Coffee. Send us a message, ask a question, or connect with our coffee house in Bahir Dar, Ethiopia."
        keywords="contact Wude Coffee, Wude Coffee phone, Wude Coffee Bahir Dar, coffee shop contact Ethiopia"
        url="https://wude-coffee.vercel.app/contact"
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