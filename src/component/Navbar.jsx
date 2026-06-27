import { useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { GiCrossedBones } from "react-icons/gi";
import { useNavigate } from "react-router-dom";

const pages = [
  { id: 1, title: "Home",      path: "/" },
  { id: 2, title: "About",     path: "/about" },
  { id: 3, title: "Education", path: "/education" },
  { id: 4, title: "Contact",   path: "/contact" },
];

const Navbar = () => {
  const [active, setActive] = useState(pages[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (page) => {
    setActive(page.id);
    navigate(page.path);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-[#00df9a]/10">
      {/* Desktop */}
      <div className="hidden md:flex items-center justify-between px-20 max-w-[1280px] mx-auto h-16">
        <div
          className="text-[#00df9a] text-2xl font-bold cursor-pointer font-mono tracking-tight"
          onClick={() => handleNav(pages[0])}
        >
          myPortfolio
        </div>

        <div className="flex items-center gap-2">
          {pages.map((nav) => (
            <button
              key={nav.id}
              onClick={() => handleNav(nav)}
              className={`relative text-[15px] font-semibold px-4 py-2 transition-colors duration-200 bg-transparent border-none cursor-pointer
                after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#00df9a]
                after:transition-all after:duration-300
                ${active === nav.id
                  ? "text-[#00df9a] after:w-full"
                  : "text-gray-400 hover:text-[#00df9a] after:w-0 hover:after:w-full"
                }`}
            >
              {nav.title}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile header */}
      <div className="md:hidden flex items-center justify-between px-6 h-16">
        <div
          className="text-[#00df9a] text-xl font-bold cursor-pointer font-mono"
          onClick={() => handleNav(pages[0])}
        >
          {"<"}myPortfolio{"/>"}
        </div>
        <button
          className="text-[#00df9a] bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen
            ? <GiCrossedBones size={22} />
            : <IoIosMenu size={28} />
          }
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#00df9a]/10 py-2">
          {pages.map((nav) => (
            <button
              key={nav.id}
              onClick={() => handleNav(nav)}
              className={`w-full text-left px-6 py-3 text-base font-semibold bg-transparent border-none cursor-pointer
                border-l-2 transition-all duration-200
                ${active === nav.id
                  ? "text-[#00df9a] border-[#00df9a]"
                  : "text-gray-400 border-transparent hover:text-[#00df9a] hover:border-[#00df9a]/50"
                }`}
            >
              {nav.title}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;