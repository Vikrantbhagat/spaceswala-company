import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Utility: decide text color based on background brightness
const getContrastColor = (bgColor) => {
  if (!bgColor) return "black"; // Default to black if no color is provided
  const color = bgColor.replace("#", "");
  
  // Handle short hex codes (e.g., #fff) by expanding them
  let hex = color.length === 3 ? color.split('').map(c => c + c).join('') : color;
  
  if (hex.length !== 6) return "black"; // Fallback

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  // Return white for dark backgrounds (low luminance) and black for light backgrounds (high luminance)
  return luminance > 0.5 ? "black" : "white";
};

const Homesidebar = ({ sections = [], scrollToSection }) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Offset the scroll position so the section becomes active slightly before it hits the very top
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let current = sections[0]?.id;

      sections.forEach((section) => {
        // Ensure ref.current exists before accessing offsetTop
        if (section.ref.current && section.ref.current.offsetTop <= scrollPosition) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  // The default text color when the item is NOT active (assuming a light page background).
  const inactiveLabelColor = "black"; 

  return (
    <>
      {/* Mobile Menu Toggle (Visible below 'md' breakpoint) */}
      <button
        className="fixed top-4 left-4 md:hidden z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg transition-transform hover:scale-105"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label={isMobileOpen ? "Close menu" : "Open menu"}
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar - Reverted to original container style (no dynamic background) */}
      <div className="hidden md:block fixed top-1/2 -translate-y-1/2 left-6 z-40">
        <nav className="flex flex-col items-center space-y-14">
          {sections.map((item) => {
            const isActive = activeSection === item.id;
            
            // Determine the active line color
            const currentLineColor = item.bgColor || "#3BAFDA";
            
            // Calculate the optimal contrast color for the text against the line color (the 'background' of the active state)
            const contrastTextColor = getContrastColor(currentLineColor);

            return (
              <div
                key={item.id}
                // Relative container for absolute text centering and touch target size
                className="relative flex justify-center cursor-pointer group py-3 px-2" 
                onClick={() => {
                  scrollToSection(item.ref);
                  setActiveSection(item.id);
                }}
              >
                {/* Animated Line/Dot */}
                <motion.div
                  className="h-1 rounded-full shadow-md"
                  style={{
                    backgroundColor: currentLineColor,
                    boxShadow: isActive
                      ? `0 0 12px 2px ${currentLineColor}`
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
                    boxShadow: `0 0 14px 2px ${currentLineColor}`,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                />

                {/* Text label - Dynamic Contrast Color */}
                <motion.span
                  className="absolute left-1/2 top-[calc(100%+8px)] font-semibold whitespace-nowrap text-xs uppercase tracking-wider transition-colors duration-300"
                  style={{
                    // This ensures the text color is high contrast against the active line color
                    color: isActive ? contrastTextColor : inactiveLabelColor,
                    textShadow: isActive ? `0 0 8px ${currentLineColor}1a` : 'none' 
                  }}
                  // x: '-50%' translates the text back by half its own width, achieving true centering.
                  initial={{ opacity: 0, y: -5, x: '-50%' }} 
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : -5,
                    x: '-50%' 
                  }}
                  // On hover, use the dynamic contrast color
                  whileHover={{ opacity: 1, y: 0, x: '-50%', color: contrastTextColor }}
                  transition={{ duration: 0.4 }}
                >
                  {item.name}
                </motion.span>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Mobile Overlay Menu (Uses AnimatePresence for smooth exit) */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.nav
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -200, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="flex flex-col space-y-5 w-11/12 max-w-xs bg-white/95 p-6 rounded-2xl shadow-2xl mt-20 ml-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-gray-500 text-sm mb-2 uppercase tracking-widest font-bold">Sections</h3>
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Homesidebar;
