import ExperienceHero from "../components/experience/ExperienceHero";
import ExperienceMoment from "../components/experience/ExperienceMoment";
import ExperienceCoffee from "../components/experience/ExperienceCoffee";
import ExperienceFood from "../components/experience/ExperienceFood";
import ExperienceAtmosphere from "../components/experience/ExperienceAtmosphere";
import ExperienceGallery from "../components/experience/ExperienceGallery";
import ExperienceCTA from "../components/experience/ExperienceCTA";
import SEO from "../components/SEO";

const Experience = () => {
  return (
    <main className="overflow-hidden">
      <SEO
        title="The Wude Experience"
        description="Discover the Wude Coffee experience in Ethiopia — authentic Ethiopian coffee, handcrafted drinks, good food, warm hospitality, and a welcoming space made for slow moments."
        keywords="Wude Coffee experience, Wude Coffee House, Ethiopian coffee experience, Ethiopian coffee house, coffee house Ethiopia, cafe Ethiopia, Ethiopian coffee, coffee shop Ethiopia"
        url="https://wude-coffee.vercel.app/experience"
      />

      <ExperienceHero />
      <ExperienceMoment />
      <ExperienceCoffee />
      <ExperienceFood />
      <ExperienceAtmosphere />
      <ExperienceGallery />
      <ExperienceCTA />
    </main>
  );
};

export default Experience;