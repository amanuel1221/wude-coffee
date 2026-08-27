import StoryBeginning from "../components/story/StoryBeginning";
import StoryClosing from "../components/story/StoryClosing";
import StoryExperience from "../components/story/StoryExperience";
import StoryHero from "../components/story/StoryHero";
import StoryOrigin from "../components/story/StoryOrigin";
import StoryPhilosophy from "../components/story/StoryPhilosophy";
import SEO from "../components/SEO";

const Story = () => {
  return (
    <>
      <SEO
        title="Our Story"
        description="Discover the story behind Wude Coffee and our connection to Ethiopia's rich coffee culture, community, and tradition."
        keywords="Wude Coffee story, Ethiopian coffee culture, Wude Ethiopia, coffee culture Bahir Dar"
        url="https://wude-coffee.vercel.app/story"
      />
      <StoryHero />
      <StoryBeginning />
      <StoryOrigin />
      <StoryPhilosophy />
      <StoryExperience />
      <StoryClosing />

    </>
  );
};

export default Story;