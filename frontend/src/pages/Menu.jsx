import MenuCategories from "../components/menu/MenuCategories";
import MenuClosingCTA from "../components/menu/MenuClosingCTA";
import MenuHero from "../components/menu/MenuHero";
import MenuHighlights from "../components/menu/MenuHighlights";

const Menu = () => {
  return (
    <main>
      <MenuHero />
      <MenuHighlights/>
      <MenuCategories/>
      <MenuClosingCTA/>
    </main>
  );
};

export default Menu;