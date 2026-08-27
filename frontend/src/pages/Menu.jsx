import MenuCategories from "../components/menu/MenuCategories";
import MenuClosingCTA from "../components/menu/MenuClosingCTA";
import MenuHero from "../components/menu/MenuHero";
import MenuHighlights from "../components/menu/MenuHighlights";
import SEO from "../components/SEO";

const Menu = () => {
  return (
    <main>
      <SEO
  title="Menu"
  description="Explore the Wude Coffee menu featuring Ethiopian coffee, drinks, breakfast, specials, and house favorites made for every moment."
  keywords="Wude Coffee menu, coffee menu Bahir Dar, Ethiopian coffee, breakfast Bahir Dar, cafe menu Ethiopia"
  url="https://wude-coffee.vercel.app/menu"
/>
      <MenuHero />
      <MenuHighlights/>
      <MenuCategories/>
      <MenuClosingCTA/>
    </main>
  );
};

export default Menu;