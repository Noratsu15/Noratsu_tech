import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "../data/content";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Sidebar() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
      const current = sections.reduce((acc, section) => {
        if (section && section.getBoundingClientRect().top < 200) {
          return section.id;
        }
        return acc;
      }, "inicio");
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Botón hamburguesa móvil */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 right-4 z-50 md:hidden glass-strong rounded-xl p-3 text-ocean-100"
      >
        {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Sidebar Desktop */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2 
          ${scrolled ? "glass-strong" : "glass"} 
          rounded-3xl p-4 py-6 transition-all duration-500`}
      >
        {/* Logo */}
        <div className="mb-4">
          <Logo size={48} />
        </div>

        {/* Nav items */}
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative group p-3 rounded-2xl transition-all duration-300
                ${isActive 
                  ? "text-ocean-900 bg-ocean-300 shadow-[0_0_20px_rgba(46,196,199,0.5)]" 
                  : "text-ocean-100 hover:text-ocean-300 hover:bg-ocean-700/50"}`}
            >
              <Icon size={20} />
              {/* Tooltip */}
              <span className="absolute left-full ml-3 px-3 py-1 rounded-lg glass-strong text-sm opacity-0 
                group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </motion.aside>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed right-0 top-0 h-full w-64 z-40 glass-strong md:hidden p-6"
          >
            <div className="mb-8 flex justify-center">
              <Logo size={60} />
            </div>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                      ${isActive 
                        ? "bg-ocean-300 text-ocean-900 font-semibold" 
                        : "text-ocean-100 hover:bg-ocean-700/50"}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

/* Logo SVG reutilizable */
export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path
        d="M20 80 L20 20 L50 55 L80 20 L80 80"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ocean-300"
      />
      <circle cx="80" cy="20" r="6" fill="currentColor" className="text-ocean-100" />
      <circle cx="20" cy="80" r="4" fill="currentColor" className="text-ocean-500" />
      <path
        d="M60 65 L60 75 M55 70 L65 70"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="text-ocean-100"
      />
    </svg>
  );
}