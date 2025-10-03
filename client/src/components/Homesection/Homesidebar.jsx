import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

/**
 * Homesidebar Component
 * A fixed, fully transparent navigation menu that appears on the left side of the screen.
 * It uses smooth text and line hover effects, highlighting the active section and hover states in blue.
 */
const Homesidebar = ({ sections, scrollToSection }) => {
    const [activeSection, setActiveSection] = useState(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Track currently visible section based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            // Offset for sensitivity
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

    // Define the color palette using blue for active/hover states
    const activeColor = "text-blue-600"; // Vibrant blue for active state
    const inactiveColor = "text-gray-400"; // Light gray for inactive state
    const hoverColor = "group-hover:text-blue-500"; // Slightly lighter blue on hover
    const lineColor = "bg-blue-500"; // Blue line for active/hover state

    return (
        <>
            {/* Mobile Menu Button - The button still needs a solid color */}
            <button
                className="fixed top-4 left-4 md:hidden z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            >
                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            {/* Navigation Container: Fully transparent on desktop */}
            <div 
                className={`fixed left-0 top-1/2 -translate-y-1/2 z-40 p-4 md:opacity-100 transition-all duration-300
                    ${
                        // On mobile, use an overlay when open
                        isMobileOpen ? 'opacity-100 block left-0 top-0 h-full w-full bg-black/50 backdrop-blur-sm' : 'opacity-0 hidden md:block'
                    }
                `}
                onClick={() => isMobileOpen && setIsMobileOpen(false)}
            >
                <nav 
                    className={`flex flex-col space-y-5 w-max 
                        ${isMobileOpen ? 'bg-white p-6 rounded-xl shadow-xl mt-[10vh] ml-4' : ''}
                    `}
                    onClick={(e) => e.stopPropagation()}
                >
                    {sections.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                scrollToSection(item.ref);
                                setIsMobileOpen(false); // Close menu after click on mobile
                            }}
                            // The button is wide and transparent
                            className="relative group px-2 py-2 transition-all duration-300 cursor-pointer text-left w-full"
                            aria-current={activeSection === item.id ? "location" : undefined}
                        >
                            {/* The navigation text */}
                            <span
                                className={`
                                    text-lg font-semibold transition-colors duration-300
                                    ${
                                        activeSection === item.id
                                            ? activeColor // Blue text for active
                                            : `${inactiveColor} ${hoverColor}` // Light text, turns blue on hover
                                    }
                                `}
                            >
                                {item.name}
                            </span>
        
                            {/* The animated underline (line effect) */}
                            <span
                                className={`
                                    absolute bottom-0 left-0 block h-[2px] ${lineColor}
                                    transition-all duration-300
                                    ${
                                        activeSection === item.id
                                            ? "w-full" // Full line for active section
                                            : "w-0 group-hover:w-full" // Expands on hover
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