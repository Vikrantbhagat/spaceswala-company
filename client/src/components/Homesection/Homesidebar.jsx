import React, { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";

/**
 * Homesidebar Component
 * A fixed, overlay navigation menu that appears on the left side of the screen on desktop.
 * It tracks the scroll position to highlight the active section.
 */
const Homesidebar = ({ sections, scrollToSection }) => {
    const [activeSection, setActiveSection] = useState(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Track currently visible section based on scroll position
    useEffect(() => {
      const handleScroll = () => {
        // Offset is reduced because the sidebar is now an overlay, and we want high sensitivity
        const scrollPosition = window.scrollY + 50; 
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
            {/* Mobile Menu Button - to toggle the menu list */}
            <button
                className="fixed top-4 left-4 md:hidden z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            {/* Overlay Navigation Container (fully transparent) */}
            <div 
                // Changed top-1/3 back to top-1/2 for precise vertical centering
                className={`fixed left-0 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 md:opacity-100 ${
                    isMobileOpen ? 'opacity-100 block' : 'opacity-0 hidden md:block'
                }`}
            >
                <nav 
                    className="flex flex-col space-y-5 w-max"
                    style={{ pointerEvents: 'auto' }}
                >
                    {sections.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                scrollToSection(item.ref);
                                setIsMobileOpen(false); // Close menu after click on mobile
                            }}
                            className="relative group px-2 py-2 transition-all duration-300 cursor-pointer text-left"
                            aria-current={activeSection === item.id ? "location" : undefined}
                        >
                            {/* The navigation text */}
                            <span
                                className={`
                                    text-lg font-semibold transition-colors duration-300
                                    ${
                                        activeSection === item.id
                                            ? "text-blue-400" 
                                            : "text-gray-200 group-hover:text-blue-300"
                                    }
                                `}
                            >
                                {item.name}
                            </span>
        
                            {/* The animated underline (line s) */}
                            <span
                                className={`
                                    absolute bottom-0 left-0 block h-[2px] bg-blue-400
                                    transition-all duration-300
                                    ${
                                        activeSection === item.id
                                            ? "w-full"
                                            : "w-0 group-hover:w-full"
                                    }
                                `}
                            ></span>
                        </button>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default Homesidebar;
