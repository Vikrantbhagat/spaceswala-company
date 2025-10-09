import React, { useState, useEffect } from "react";
import { motion } from "framer-motion"; 

// --- Utility: decide text color based on background brightness ---
const getContrastColor = (bgColor) => {
  // Use a default blue if no color is provided, ensuring contrast works
  const defaultBlue = "#3BAFDA"; 
  const colorToTest = bgColor || defaultBlue;
  
  const color = colorToTest.replace("#", "");
  
  // Handle short hex codes (e.g., #fff) by expanding them
  let hex = color.length === 3 ? color.split('').map(c => c + c).join('') : color;
  
  if (hex.length !== 6) return "white"; // Fallback to white for safety/dark line

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  // Return white for dark backgrounds (low luminance) and black for light backgrounds (high luminance)
  return luminance > 0.5 ? "black" : "white";
};

// --- Framer Motion Spring Configuration for Smoothness ---
const springTransition = {
    type: "spring",
    // Lower stiffness means a more "bendy" feel
    stiffness: 200, 
    // Higher damping helps it settle without excessive bounce
    damping: 25, 
    mass: 1 // Keep mass consistent
};

// --- Homesidebar Component ---
const Homesidebar = ({ sections = [], scrollToSection }) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || null);
  
  // Define the default active/line color
  const defaultLineColor = "#3BAFDA"; // A consistent, vibrant blue

  // Effect to handle scroll-based active section detection
  useEffect(() => {
    const handleScroll = () => {
      // Offset the scroll position so the section becomes active slightly before it hits the very top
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

  // The default text color when the item is NOT active (assuming a light page background).
  const inactiveLabelColor = "#333333"; // Slightly softer black

  return (
    // Tailwind classes for desktop-only fixed sidebar
    <div className="hidden md:block fixed top-1/2 -translate-y-1/2 left-6 z-40">
      <nav className="flex flex-col items-center space-y-14">
        {sections.map((item) => {
          const isActive = activeSection === item.id;
          
          // Determine the line color, defaulting to the vibrant blue
          const currentLineColor = item.bgColor || defaultLineColor;
          
          // Calculate the optimal contrast color for the text against the line color
          const contrastTextColor = getContrastColor(currentLineColor);

          return (
            <div
              key={item.id}
              // Relative container for absolute text centering and touch target size
              className="relative flex justify-center cursor-pointer group py-3 px-2" 
              onClick={() => {
                scrollToSection(item.ref);
                setActiveSection(item.id); // Also set active state immediately on click
              }}
            >
              {/* Animated Line/Dot */}
              <motion.div
                className="h-1 rounded-full shadow-lg" // Stronger shadow for "glow" effect
                style={{
                  backgroundColor: currentLineColor,
                  boxShadow: isActive
                    ? `0 0 16px 3px ${currentLineColor}` // Larger glow when active
                    : "none",
                }}
                initial={{ width: 18, opacity: 0.7 }} // Slightly smaller dot when inactive
                animate={{
                  // Smoother width change: now 110px when active
                  width: isActive ? 110 : 18, 
                  opacity: isActive ? 1 : 0.7,
                }}
                whileHover={{
                  // Hover width is slightly longer than inactive, but shorter than active
                  width: isActive ? 110 : 40, 
                  opacity: 1,
                  boxShadow: `0 0 18px 3px ${currentLineColor}`, // Glow on hover
                }}
                transition={springTransition} // Apply the custom smooth spring transition
              />

              {/* Text label - Dynamic Contrast Color */}
              <motion.span
                className="absolute left-1/2 top-[calc(100%+8px)] font-semibold whitespace-nowrap text-xs uppercase tracking-wider"
                style={{
                  color: isActive ? contrastTextColor : inactiveLabelColor,
                  // Use a subtle text shadow that matches the line color
                  textShadow: isActive ? `0 0 10px ${currentLineColor}40` : 'none', 
                }}
                initial={{ opacity: 0, y: -5, x: '-50%' }} 
                animate={{
                  opacity: isActive ? 1 : 0,
                  y: isActive ? 0 : -5,
                  x: '-50%' 
                }}
                // On hover, make text appear if not active, using contrast color
                whileHover={{ 
                    opacity: 1, 
                    y: 0, 
                    x: '-50%', 
                    color: contrastTextColor // Ensure contrast color on hover for readability
                }}
                transition={{ duration: 0.3 }} // Faster transition for text appearance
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