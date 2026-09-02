import { lazy, Suspense } from "react";
import VisitHero from "../components/visit/VisitHero";
import SEO from "../components/SEO";

const VisitIntro = lazy(() => import("../components/visit/VisitIntro"));
const VisitDetails = lazy(() => import("../components/visit/VisitDetails"));
const VisitGallery = lazy(() => import("../components/visit/VisitGallery"));
const VisitMap = lazy(() => import("../components/visit/VisitMap"));

const SectionFallback = () => (
  <div
    aria-hidden="true"
    className="flex min-h-[300px] items-center justify-center bg-coffee-bg"
  >
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-coffee-dark/20 border-t-ethiopian-green" />
  </div>
);

const Visit = () => {
  return (
    <main className="overflow-hidden">
      <SEO
        title="Visit Wude Coffee"
        description="Plan your visit to Wude Coffee in Bahir Dar, Ethiopia. Find our location, opening hours, directions, and everything you need for a relaxed coffee experience."
        keywords="Wude Coffee location, Wude Coffee Bahir Dar, coffee shop Bahir Dar, cafe Bahir Dar, Ethiopian coffee house, Wude Coffee opening hours"
        url="/visit"
        image="/wude-og.jpg"
      />

      <VisitHero />

      <Suspense fallback={<SectionFallback />}>
        <VisitIntro />
        <VisitDetails />
        <VisitGallery />
        <VisitMap />
      </Suspense>
    </main>
  );
};

export default Visit;