import BrandIntro from "../components/BrandIntro";
import CoffeeOrigin from "../components/CoffeeOrigin";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import GalleryPreview from "../components/GalleryPreview";
import Hero from "../components/Hero";
import OurStory from "../components/OurStory";
import SignatureCoffee from "../components/SignatureCoffee";
import VisitWude from "../components/VisitWude";
import SEO from "../components/SEO";


const HomePage = () => {
  return (
    <>

      <main>
        <SEO
        title="Ethiopian Coffee & Good Moments"
        description="Discover Wude Coffee — a modern Ethiopian coffee house serving carefully crafted coffee, breakfast, and house favorites in Bahir Dar, Ethiopia."
        keywords="Wude Coffee, Ethiopian coffee, coffee shop Bahir Dar, cafe Bahir Dar, Ethiopian cafe, specialty coffee Ethiopia"
        url="https://wude-coffee.vercel.app/"
      />
        <Hero/>
        <BrandIntro/>
        <SignatureCoffee/>
        <CoffeeOrigin/>
        <Experience/>
        <OurStory/>
        <GalleryPreview/>
        <VisitWude/>       
      </main>

     
    </>
  );
};

export default HomePage;