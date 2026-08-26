import ExperienceHero from "../components/experience/ExperienceHero";
import ExperienceMoment from "../components/experience/ExperienceMoment";
import ExperienceCoffee from "../components/experience/ExperienceCoffee";
import ExperienceFood from "../components/experience/ExperienceFood";
import ExperienceAtmosphere from "../components/experience/ExperienceAtmosphere";
import ExperienceGallery from "../components/experience/ExperienceGallery";
import ExperienceCTA from "../components/experience/ExperienceCTA";

const Experience = () => {
  return (
    <main className="overflow-hidden">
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