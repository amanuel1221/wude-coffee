import { lazy, Suspense } from "react";
import SEO from "../components/SEO";
import StoryHero from "../components/story/StoryHero";

const StoryBeginning = lazy(() => import("../components/story/StoryBeginning"));
const StoryOrigin = lazy(() => import("../components/story/StoryOrigin"));
const StoryPhilosophy = lazy(() => import("../components/story/StoryPhilosophy"));
const StoryExperience = lazy(() => import("../components/story/StoryExperience"));
const StoryClosing = lazy(() => import("../components/story/StoryClosing"));

const SectionFallback = () => (
  <div
    aria-hidden="true"
    className="flex min-h-[300px] items-center justify-center bg-coffee-bg"
  >
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-coffee-dark/20 border-t-ethiopian-green" />
  </div>
);

const Story = () => {
  return (
    <>
      <SEO
        title="Our Story"
        description="Discover the story behind Wude Coffee and our connection to Ethiopia's rich coffee culture, community, and tradition."
        keywords="Wude Coffee story, Ethiopian coffee culture, Wude Ethiopia, coffee culture Bahir Dar"
        url="https://wude-coffee.vercel.app/story"
      />

      <main>
        <StoryHero />

        <Suspense fallback={<SectionFallback />}>
          <StoryBeginning />
          <StoryOrigin />
          <StoryPhilosophy />
          <StoryExperience />
          <StoryClosing />
        </Suspense>
      </main>
    </>
  );
};

export default Story;