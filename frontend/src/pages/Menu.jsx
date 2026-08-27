import { lazy, Suspense } from "react";
import MenuHero from "../components/menu/MenuHero";
import SEO from "../components/SEO";

const MenuHighlights = lazy(() => import("../components/menu/MenuHighlights"));
const MenuCategories = lazy(() => import("../components/menu/MenuCategories"));
const MenuClosingCTA = lazy(() => import("../components/menu/MenuClosingCTA"));

const SectionFallback = () => (
  <div
    aria-hidden="true"
    className="flex min-h-[300px] items-center justify-center bg-coffee-bg"
  >
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-coffee-dark/20 border-t-ethiopian-green" />
  </div>
);

const Menu = () => {
  return (
    <>
      <SEO
        title="Menu"
        description="Explore the Wude Coffee menu featuring Ethiopian coffee, drinks, breakfast, specials, and house favorites made for every moment."
        keywords="Wude Coffee menu, coffee menu Bahir Dar, Ethiopian coffee, breakfast Bahir Dar, cafe menu Ethiopia"
        url="https://wude-coffee.vercel.app/menu"
      />

      <main>
        <MenuHero />

        <Suspense fallback={<SectionFallback />}>
          <MenuHighlights />
          <MenuCategories />
          <MenuClosingCTA />
        </Suspense>
      </main>
    </>
  );
};

export default Menu;