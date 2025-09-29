import React, { useState, useEffect } from "react";

const Homesidebar = ({ sections, scrollToSection }) => {
  const [activeSection, setActiveSection] = useState(null);

  // Track currently visible section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // header offset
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
    <div className="w-64 h-screen sticky top-0 bg-gradient-to-b from-indigo-700 to-purple-600 text-white flex flex-col p-6 shadow-lg z-50">
      <h2 className="text-2xl font-bold mb-6 border-b border-white/30 pb-2">Sections</h2>

      <nav className="flex flex-col space-y-3 w-full">
        {sections.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.ref)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 font-medium text-left ${
              activeSection === item.id
                ? "bg-white text-purple-700 shadow-xl"
                : "hover:bg-white/20 text-white"
            }`}
          >
            <span>{item.name}</span>
            {activeSection === item.id && (
              <span className="w-3 h-3 bg-purple-700 rounded-full"></span>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto text-white/70 text-sm">
        &copy; 2025 SpacesWala
      </div>
    </div>
  );
};

export default Homesidebar;
