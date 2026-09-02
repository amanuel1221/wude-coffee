import { lazy, Suspense } from "react";
import Hero from "../components/Hero";
import BrandIntro from "../components/BrandIntro";
import SEO from "../components/SEO";

const SignatureCoffee = lazy(() => import("../components/SignatureCoffee"));
const CoffeeOrigin = lazy(() => import("../components/CoffeeOrigin"));
const Experience = lazy(() => import("../components/Experience"));
const OurStory = lazy(() => import("../components/OurStory"));
const GalleryPreview = lazy(() => import("../components/GalleryPreview"));
const VisitWude = lazy(() => import("../components/VisitWude"));

const SectionFallback = () => (
  <div
    aria-hidden="true"
    className="flex min-h-[300px] items-center justify-center bg-coffee-bg"
  >
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-coffee-dark/20 border-t-ethiopian-green" />
  </div>
);

const HomePage = () => {
  return (
    <>
      <SEO
        title="Ethiopian Coffee & Good Moments"
        description="Discover Wude Coffee in Bahir Dar, Ethiopia — a welcoming coffee house serving Ethiopian coffee, handcrafted drinks, breakfast, and house favorites."
        keywords="Wude Coffee, Ethiopian coffee, coffee shop Bahir Dar, cafe Bahir Dar, Ethiopian cafe, specialty coffee Ethiopia, coffee house Bahir Dar"
        url="/"
        image="/wude-og.jpg"
      />
      <main>
        <Hero />
        <BrandIntro />

        <Suspense fallback={<SectionFallback />}>
          <SignatureCoffee />
          <CoffeeOrigin />
          <Experience />
          <OurStory />
          <GalleryPreview />
          <VisitWude />
        </Suspense>
      </main>
    </>
  );
};

export default HomePage;