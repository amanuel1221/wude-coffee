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
        description="Experience Wude Coffee — carefully crafted Ethiopian coffee, welcoming spaces, meaningful conversations, and moments worth slowing down for."
        keywords="Wude Coffee experience, coffee experience Ethiopia, cafe Bahir Dar, Ethiopian coffee house"
        url="https://https://wude-coffee.vercel.app/experience"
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