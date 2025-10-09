import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// --- Utility: Get contrast text color based on background brightness ---
const getContrastColor = (bgColor) => {
  const colorToTest = bgColor || "#FFFFFF";
  const rgb = colorToTest.match(/\d+/g); // extract RGB values

  if (rgb) {
    // Convert RGB to luminance
    const r = parseInt(rgb[0]);
    const g = parseInt(rgb[1]);
    const b = parseInt(rgb[2]);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? "black" : "white"; // Light bg -> black text, dark bg -> white text
  }
  return "white";
};

const springTransition = {
  type: "spring",
  stiffness: 200,
  damping: 25,
  mass: 1
};

const Homesidebar = ({
  sections = [],
  scrollToSection,
  defaultLineColor = "#888888"
}) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || null);

  // ✅ Auto-detect body background color
  const bodyBgColor = window.getComputedStyle(document.body).backgroundColor;
  const inactiveLabelColor = getContrastColor(bodyBgColor); // Set text color based on background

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
    <div className="hidden md:block fixed top-1/2 -translate-y-1/2 left-6 z-40">
      <nav className="flex flex-col items-center space-y-14">
        {sections.map((item) => {
          const isActive = activeSection === item.id;
          const activeLineColor = item.bgColor || "#ffffff";
          const currentLineColor = isActive ? activeLineColor : defaultLineColor;
          const activeTextColor = getContrastColor(activeLineColor);

          return (
            <div
              key={item.id}
              className="relative flex justify-center cursor-pointer group py-3 px-2"
              onClick={() => {
                scrollToSection(item.ref);
                setActiveSection(item.id);
              }}
            >
              {/* Sidebar Line */}
              <motion.div
                className="h-1"
                style={{ backgroundColor: currentLineColor }}
                initial={{ width: 18, opacity: 0.7 }}
                animate={{ width: isActive ? 110 : 18, opacity: isActive ? 1 : 0.7 }}
                whileHover={{ width: isActive ? 110 : 40, opacity: 1 }}
                transition={springTransition}
              />

              {/* Sidebar Text */}
              <motion.span
                className="absolute left-1/2 top-[calc(100%+8px)] font-semibold whitespace-nowrap text-xs uppercase tracking-wider"
                style={{
                  color: isActive ? activeTextColor : inactiveLabelColor
                }}
                initial={{ opacity: 0, y: -5, x: "-50%" }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : -5, x: "-50%" }}
                whileHover={{ opacity: 1, y: 0, x: "-50%", color: activeTextColor }}
                transition={{ duration: 0.3 }}
              >
                {item.name}
              </motion.span>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Homesidebar;
