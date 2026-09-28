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
        title="Wude Coffee Menu in Bahir Dar"
        description="Explore the Wude Coffee menu in Bahir Dar, featuring Ethiopian coffee, handcrafted drinks, breakfast, specials, and house favorites made for every moment."
        keywords="Wude Coffee menu, coffee menu Bahir Dar, Ethiopian coffee, breakfast Bahir Dar, cafe menu Ethiopia, Wude Coffee drinks, coffee shop menu Ethiopia"
        url="/menu"
        image="/wude-og.jpg"
      />

      <main>
        <MenuHero />

        <Suspense fallback={<SectionFallback />}>
          <MenuCategories />
          <MenuClosingCTA />
        </Suspense>
      </main>
    </>
  );
};

export default Menu;