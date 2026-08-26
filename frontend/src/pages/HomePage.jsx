import BrandIntro from "../components/BrandIntro";
import CoffeeOrigin from "../components/CoffeeOrigin";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import GalleryPreview from "../components/GalleryPreview";
import Hero from "../components/Hero";
import OurStory from "../components/OurStory";
import SignatureCoffee from "../components/SignatureCoffee";
import VisitWude from "../components/VisitWude";


const HomePage = () => {
  return (
    <>

      <main>
        <Hero/>
        <BrandIntro/>
        <SignatureCoffee/>
        <CoffeeOrigin/>
        <Experience/>
        <OurStory/>
        <GalleryPreview/>
        <VisitWude/>
        <Footer/>
       
      </main>

     
    </>
  );
};

export default HomePage;