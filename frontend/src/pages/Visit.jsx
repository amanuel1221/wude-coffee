import VisitDetails from "../components/visit/VisitDetails";
import VisitGallery from "../components/visit/VisitGallery";
import VisitHero from "../components/visit/VisitHero";
import VisitIntro from "../components/visit/VisitIntro";
import VisitMap from "../components/visit/VisitMap";


const Visit = () => {
  return (
    <main className="overflow-hidden">
      <VisitHero />
      <VisitIntro/>
      <VisitDetails/>
      <VisitGallery/>
      <VisitMap/>
    </main>
  );
};

export default Visit;