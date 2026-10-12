import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiHome,
  HiOutlineHome,
  HiMapPin,
  HiOutlineMapPin,
  HiEnvelope,
  HiOutlineEnvelope,
  HiOutlineShoppingBag,
} from "react-icons/hi2";

const MobileBottomNav = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        setIsVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    {
      to: "/",
      label: "Home",
      icon: HiOutlineHome,
      activeIcon: HiHome,
    },
    {
      to: "/products",
      label: "Menu",
      icon: HiOutlineShoppingBag,
      activeIcon: HiOutlineShoppingBag,
    },
    {
      to: "/visit",
      label: "Visit",
      icon: HiOutlineMapPin,
      activeIcon: HiMapPin,
    },
    {
      to: "/contact",
      label: "Contact",
      icon: HiOutlineEnvelope,
      activeIcon: HiEnvelope,
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:hidden transition-transform duration-300 ease-out ${
        isVisible ? "translate-y-0" : "translate-y-[120%]"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between rounded-[1.5rem] border border-[#E5DED4] bg-[#FFFDFC]/95 px-2 py-2 shadow-[0_8px_35px_rgba(45,33,26,0.14)] backdrop-blur-xl">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 transition-all duration-300 ${
                isActive
                  ? "text-[#006B3F]"
                  : "text-[#756B63] active:scale-95"
              }`
            }
          >
            {({ isActive }) => {
              const Icon = isActive ? item.activeIcon : item.icon;

              return (
                <>
                  {isActive && (
                    <span className="absolute -top-2 h-1 w-5 rounded-full bg-[#006B3F]" />
                  )}

                  <span
                    className={`flex items-center justify-center transition-transform duration-300 ${
                      isActive ? "scale-110" : ""
                    }`}
                  >
                    <Icon className="text-[21px]" />
                  </span>

                  <span
                    className={`text-[10px] leading-none tracking-wide ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              );
            }}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default MobileBottomNav;