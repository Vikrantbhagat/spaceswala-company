import React from 'react';
// Import the necessary custom Typography component
import { TypographyH4 } from "./custom/Typography"; 

/**
 * SidebarNavigation Component
 * Displays a sticky, full-height sidebar with links to scroll to page sections.
 * * @param {Array<Object>} sections - Array of section objects: [{ id, name, ref }]
 * @param {function} scrollToSection - Function to execute scrolling when a link is clicked.
 */
const SidebarNavigation = ({ sections, scrollToSection }) => {
  return (
    // The sidebar container: fixed width, sticky to the top, full height, dark background
    <div className="w-64 bg-gray-800 text-white p-6 sticky top-0 h-screen overflow-y-auto z-20 shrink-0">
      
      {/* Title/Header */}
      <TypographyH4 className="mb-6 border-b border-gray-700 pb-3 text-2xl font-bold">
        Page Sections
      </TypographyH4>
      
      {/* Navigation Links */}
      <nav className="space-y-2">
        {sections.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.ref)}
            className="w-full text-left p-3 rounded-lg transition-colors duration-200 hover:bg-gray-700 font-medium"
          >
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default SidebarNavigation;