import VisitDetails from "../components/visit/VisitDetails";
import VisitGallery from "../components/visit/VisitGallery";
import VisitHero from "../components/visit/VisitHero";
import VisitIntro from "../components/visit/VisitIntro";
import VisitMap from "../components/visit/VisitMap";
import SEO from "../components/SEO";


const Visit = () => {
  return (
    <main className="overflow-hidden">
      <SEO
        title="Visit Wude Coffee"
        description="Plan your visit to Wude Coffee in Bahir Dar, Ethiopia. Find our location, opening hours, directions, and everything you need before your visit."
        keywords="Wude Coffee location, Wude Coffee Bahir Dar, coffee shop Bahir Dar, cafe near me Bahir Dar"
        url="https://wude-coffee.vercel.app/visit"
      />
      <VisitHero />
      <VisitIntro />
      <VisitDetails />
      <VisitGallery />
      <VisitMap />
    </main>
  );
};

export default Visit;