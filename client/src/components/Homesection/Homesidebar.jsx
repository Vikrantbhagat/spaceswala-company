import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

// Utility: decide text color based on background brightness
const getContrastColor = (bgColor) => {
  if (!bgColor) return "white";
  const color = bgColor.replace("#", "");
  if (color.length !== 6) return "black";

  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.5 ? "black" : "white";
};

const Homesidebar = ({ sections, scrollToSection }) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let current = sections[0]?.id;
      sections.forEach((section) => {
        if (section.ref.current && section.ref.current.offsetTop <= scrollPosition) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        className="fixed top-4 left-4 md:hidden z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label={isMobileOpen ? "Close menu" : "Open menu"}
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block fixed top-1/2 -translate-y-1/2 left-6 z-40">
        <nav className="flex flex-col items-center space-y-14">
          {sections.map((item) => {
            const isActive = activeSection === item.id;
            const textColor = getContrastColor(item.bgColor || "#3BAFDA");

            return (
              <div
                key={item.id}
                className="relative w-full flex justify-center cursor-pointer group"
                onClick={() => {
                  scrollToSection(item.ref);
                  setActiveSection(item.id);
                }}
              >
                {/* Animated line */}
                <motion.div
                  className="h-1 rounded-full shadow-md"
                  style={{
                    backgroundColor: item.bgColor || "#3BAFDA",
                    boxShadow: isActive
                      ? `0 0 12px 2px ${item.bgColor || "#3BAFDA"}`
                      : "none",
                  }}
                  initial={{ width: 24, opacity: 0.6 }}
                  animate={{
                    width: isActive ? 90 : 24,
                    opacity: isActive ? 1 : 0.6,
                  }}
                  whileHover={{
                    width: 100,
                    opacity: 1,
                    boxShadow: `0 0 14px 2px ${item.bgColor || "#3BAFDA"}`,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                />

                {/* Text label */}
                <motion.span
                  className="absolute left-[120%] font-semibold whitespace-nowrap"
                  style={{
                    color: textColor,
                    textShadow: `0 0 5px rgba(0,0,0,0.2)`,
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : -10,
                  }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {item.name}
                </motion.span>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Mobile Overlay Menu */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md md:hidden"
          onClick={() => setIsMobileOpen(false)}
        >
          <motion.nav
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -200, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="flex flex-col space-y-5 w-11/12 max-w-xs bg-white/95 p-6 rounded-2xl shadow-2xl mt-20 ml-4"
            onClick={(e) => e.stopPropagation()}
          >
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.ref);
                  setIsMobileOpen(false);
                }}
                className={`text-left text-lg font-semibold p-3 rounded-xl transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-blue-100 text-blue-700 shadow-inner"
                    : "text-gray-800 hover:text-blue-600 hover:bg-gray-100"
                }`}
              >
                {item.name}
              </button>
            ))}
          </motion.nav>
        </div>
      )}
    </>
  );
};

export default Homesidebar;
