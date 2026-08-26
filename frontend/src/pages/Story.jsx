import StoryBeginning from "../components/story/StoryBeginning";
import StoryClosing from "../components/story/StoryClosing";
import StoryExperience from "../components/story/StoryExperience";
import StoryHero from "../components/story/StoryHero";
import StoryOrigin from "../components/story/StoryOrigin";
import StoryPhilosophy from "../components/story/StoryPhilosophy";

const Story = () => {
  return (
    <>
      <StoryHero />
      <StoryBeginning/>
      <StoryOrigin/>
      <StoryPhilosophy/>
      <StoryExperience/>
      <StoryClosing/>
      
    </>
  );
};

export default Story;