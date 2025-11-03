import React from "react";
import {
  Navbar,
  Collapse,
  Typography,
  IconButton,
} from "@material-tailwind/react";
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  UserIcon,
  InformationCircleIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NavList() {
  const { t, i18n } = useTranslation();

  const transition = (lang) => {
    i18n.changeLanguage(lang);
  };

  const navLinks = [
    { name: t("home"), path: "/", icon: <HomeIcon className="w-4 h-4 mr-2" /> },
    {
      name: t("account"),
      path: "/account",
      icon: <UserIcon className="w-4 h-4 mr-2" />,
    },
    {
      name: t("about us"),
      path: "/about",
      icon: <InformationCircleIcon className="w-4 h-4 mr-2" />,
    },
    {
      name: t("our location"),
      path: "/location",
      icon: <MapPinIcon className="w-4 h-4 mr-2" />,
    },
    {
      name: t("buyers"),
      path: "/buyers",
      icon: <InformationCircleIcon className="w-4 h-4 mr-2" />,
    },
  ];

  const linkClass =
    "relative flex items-center text-gray-300 hover:text-[#d4af37] transition-colors duration-300 font-medium tracking-wider uppercase text-sm";

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:gap-8">
      <ul className="my-2 flex flex-col gap-6 lg:mb-0 lg:mt-0 lg:flex-row lg:gap-8">
        {navLinks.map((link) => (
          <Link key={link.name} to={link.path}>
            <Typography as="li" variant="small" className="p-1 group">
              <span className={linkClass}>
                <span className="text-[#d4af37] group-hover:scale-110 transition-transform duration-300">
                  {link.icon}
                </span>
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Typography>
          </Link>
        ))}
      </ul>

      {/* === LANGUAGE BUTTONS === */}
      <div className="translate flex items-center justify-center lg:ml-6 bg-gray-900/30 rounded-full px-3 py-1 shadow-md backdrop-blur-sm">
        <button
          onClick={() => transition("en")}
          className="mx-1 px-3 py-1 text-sm font-semibold text-gray-200 rounded-md transition-all duration-300 hover:text-[#d4af37] hover:bg-gray-800/50 active:scale-95"
        >
          EN
        </button>
        <span className="text-gray-500">|</span>
        <button
          onClick={() => transition("uz")}
          className="mx-1 px-3 py-1 text-sm font-semibold text-gray-200 rounded-md transition-all duration-300 hover:text-[#d4af37] hover:bg-gray-800/50 active:scale-95"
        >
          UZ
        </button>
        <span className="text-gray-500">|</span>
        <button
          onClick={() => transition("ru")}
          className="mx-1 px-3 py-1 text-sm font-semibold text-gray-200 rounded-md transition-all duration-300 hover:text-[#d4af37] hover:bg-gray-800/50 active:scale-95"
        >
          RU
        </button>
      </div>
    </div>
  );
}

export function NavbarSimple() {
  const [openNav, setOpenNav] = React.useState(false);

  const handleWindowResize = () =>
    window.innerWidth >= 960 && setOpenNav(false);

  React.useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  return (
    <Navbar className="rounded-none mx-auto max-w-full px-8 py-4 bg-gradient-to-b from-[#0b0b0b]/95 to-[#1a1a1a]/90 backdrop-blur-xl border-b border-[#2a2a2a]/70 shadow-[0_0_20px_rgba(0,0,0,0.7)] sticky top-0 z-50">
      <div className="flex items-center justify-between text-white">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="logo"
            className="w-8 h-8 object-contain brightness-125 drop-shadow-[0_0_8px_#d4af37]"
          />
          <Typography
            as="span"
            variant="h6"
            className="cursor-pointer text-[#d4af37] font-semibold tracking-[4px] uppercase hover:brightness-125 transition"
          >
            N's <span className="text-white">Clothes</span>
          </Typography>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <NavList />
        </div>

        {/* Mobile Menu Button */}
        <IconButton
          variant="text"
          className="ml-auto h-6 w-6 text-gray-300 hover:text-[#d4af37] focus:bg-transparent active:bg-transparent lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Bars3Icon className="h-6 w-6" strokeWidth={2} />
          )}
        </IconButton>
      </div>

      {/* Mobile Collapse Menu */}
      <Collapse open={openNav}>
        <div className="bg-[#111111]/90 p-4 rounded-lg mt-3 border border-[#2a2a2a]/80 shadow-lg">
          <NavList />
        </div>
      </Collapse>
    </Navbar>
  );
}

export default NavbarSimple;
