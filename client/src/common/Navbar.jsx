import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation for cleaner path check
// Imported new icons: Search and Share2
import { Home, Building2, Globe2, UserCircle, Search, Share2 } from "lucide-react";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

// Custom Hamburger Icon Component (Kept as is)
const HamburgerIcon = ({ size = 28, className = "" }) => {
  const lineClass = "bg-gray-700 group-hover:bg-blue-600";
  const transitionClass = "transition-colors duration-300";

  return (
    <div
      className={`flex flex-col items-end justify-center space-y-1 ${className}`}
      style={{ width: size * 0.7, height: size * 0.55 }}
    >
      {/* Top Line (Full width) */}
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>

      {/* Middle Line (Half width) */}
      <span
        className={`w-1/2 h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>

      {/* Bottom Line (Full width) */}
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>
    </div>
  );
};

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation(); // Get current path for dark background check
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // A higher scroll threshold makes the transparency last longer at the top.
  const SCROLL_THRESHOLD = 50; 

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    
    // Initial check in case the user reloads partway down the page
    handleScroll(); 
    
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  // Utility Function for new button clicks
  const handleSearchClick = () => {
    console.log("Search button clicked!");
    navigate("/search");
  };

  const handleShareClick = () => {
    console.log("Share button clicked!");
    // Check if the Web Share API is available
    if (navigator.share) {
      navigator.share({
        title: 'SpacesWala',
        url: window.location.href,
      }).catch((error) => console.error('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support the Web Share API
      alert(`Share this link: ${window.location.href}`);
    }
  };


  // --- Utility Button Component (Consolidated and simplified) ---
  const UtilityButton = ({ icon: Icon, onClick, label, sizeClass = "w-10 h-10", iconSize = 20 }) => {
    return (
      <button
        className={`flex items-center justify-center ${sizeClass} rounded-full bg-white shadow-md transition-all duration-300 group 
                    hover:scale-110 hover:shadow-lg`}
        onClick={onClick}
        title={label}
      >
        <Icon 
          size={iconSize} 
          className="text-gray-700 group-hover:text-blue-600 transition-colors duration-300" 
        />
      </button>
    );
  };
  // ------------------------------------

  // --- Menu Item Component (Minor Refactor) ---
  const MenuItem = ({ to, icon: Icon, label }) => {
    // Paths where the hero section is dark and the navbar needs light text
    const darkBackgroundPaths = ["/", "/services", "/aboutus"];
    const isOverDarkHero = !isScrolled && darkBackgroundPaths.includes(location.pathname);

    const baseTextColor = isOverDarkHero ? "text-white" : "text-gray-900"; 
    const hoverTextColor = isOverDarkHero ? "hover:text-blue-300" : "hover:text-blue-600";
    const iconColor = isOverDarkHero
      ? "text-white group-hover:text-blue-300"
      : "text-gray-700 group-hover:text-blue-600";
    const underlineColor = isOverDarkHero ? "after:bg-blue-300" : "after:bg-blue-600";

    return (
      <button
        onClick={() => navigate(to)}
        className={`relative flex items-center gap-2 px-3 py-1 font-medium text-base xl:text-lg transition-all duration-300 group font-inter 
          ${baseTextColor} ${hoverTextColor}`}
      >
        <Icon
          size={18}
          className={`transition-colors duration-300 ${iconColor}`}
        />
        <span
          className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 
            after:w-0 after:h-[2px] ${underlineColor}
            after:transition-all after:duration-300 group-hover:after:w-full`}
        >
          {label}
        </span>
      </button>
    );
  };
  // -------------------------------------------------------------------------

  // --- Main Navbar Component Render ---
  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-inter
        ${
          isScrolled
            ? // SCROLLED STATE: Adds background, border, shadow, and the GLASS EFFECT (backdrop-blur-lg)
              "bg-white/30 backdrop-blur-lg border-b border-gray-200 shadow-xl"
            : // TOP STATE: Fully transparent
              "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05] cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-20 sm:h-25"
          />
        </div>

        {/* Desktop Menu + Enquire Button */}
        <div
          className="hidden lg:flex items-center space-x-8 font-semibold font-inter"
        >
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />

          {/* Enquire Now Button */}
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter"
          >
            <span className="relative z-10 font-inter">Enquire Now</span>
            {/* Thin white animated border */}
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
          </button>
        </div>

        {/* Utility Buttons (Search & Share) + Sidebar Toggle */}
        <div className="flex items-center space-x-3"> 
          
          {/* Desktop/Mobile Utility Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <UtilityButton icon={Search} onClick={handleSearchClick} label="Search" />
            <UtilityButton icon={Share2} onClick={handleShareClick} label="Share Page" />
          </div>

          {/* Universal Sidebar Toggle Button (using UtilityButton for consistency) */}
          <UtilityButton 
            icon={() => <HamburgerIcon size={28} className="lg:hidden" />} // Mobile size
            onClick={toggleSidebar} 
            label="Open Menu" 
            sizeClass="w-12 h-12 lg:hidden" // Bigger size for mobile (w-12 h-12)
            iconSize={28} // For general accessibility/size prop
          />
          <UtilityButton 
            icon={() => <HamburgerIcon size={24} />} // Desktop size
            onClick={toggleSidebar} 
            label="Open Menu" 
            sizeClass="w-10 h-10 hidden lg:flex" // Standard size for desktop (w-10 h-10)
            iconSize={24}
          />
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Button Animation Styles (Kept as is) */}
      <style jsx>{`
        @keyframes border-spin {
          0% {
            clip-path: inset(0 100% 0 0);
          }
          25% {
            clip-path: inset(0 0 100% 0);
          }
          50% {
            clip-path: inset(100% 0 0 0);
          }
          75% {
            clip-path: inset(0 0 0 100%);
          }
          100% {
            clip-path: inset(0 100% 0 0);
          }
        }

        .animate-border-spin {
          animation: border-spin 3s linear infinite;
        }
      `}</style>
    </>
  );
}

export default Navbar;