import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Building2,
  Globe2,
  UserCircle,
  Search,
  Share2,
  Linkedin,
  Facebook,
  Copy,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

// --- SEARCHABLE PAGES AND TERMS ---
const PAGES_AND_SEARCH_TERMS = [
  // Core Pages
  { term: "Home", route: "/" },
  { term: "Properties for Sale", route: "/properties" },
  { term: "Property Details", route: "/propertydetails" }, // Assuming this leads to a generic search or the main page
  { term: "Buy Residential", route: "/buyresidential" },
  { term: "Services", route: "/services" },
  { term: "About Us", route: "/aboutus" },
  { term: "Contact Us", route: "/contactus" },
  { term: "Pay Rent", route: "/payrent" },
  { term: "Blog Articles", route: "/blog" },
  { term: "Enquiry Form", route: "/enquiry" },
  
  
  // Projects
  { term: "View Projects", route: "/projects" },
  
  // Authentication
  { term: "Login", route: "/login" },
  { term: "Register Account", route: "/register" },

  // Dashboards & Packages
  { term: "Customer Dashboard", route: "/customerpanel" },
  { term: "Broker Panel", route: "/brokerpanel" },
  { term: "Developer Plans", route: "/developer" },
  { term: "Broker Plans", route: "/broker" },
  { term: "Owner Plans", route: "/owner" },
  { term: "Premium Plans", route: "/premiumplans" },
  { term: "Pricing", route: "/pricing" },

  // All About Us
  { term: "Company Overview", route: "/companyoverview" },
  { term: "Leadership Team", route: "/leadershipteam" },
  { term: "Sustainability", route: "/sustainability" },
  { term: "Corporate Governance", route: "/corporategovernance" },
];

// Combine all unique search terms for display in suggestions
const UNIQUE_SUGGESTION_TERMS = Array.from(new Set(PAGES_AND_SEARCH_TERMS.map(p => p.term)));
// ------------------------------------------------------------------

// ✅ Hamburger icon that adapts color dynamically (Unchanged)
const HamburgerIcon = ({ size = 28, color = "white" }) => {
  return (
    <div
      style={{
        width: size * 0.7,
        height: size * 0.55,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-end",
        gap: "4px",
      }}
    >
      <span
        style={{
          width: "100%",
          height: "2px",
          backgroundColor: color,
          borderRadius: "2px",
          transition: "background-color 0.3s",
        }}
      />
      <span
        style={{
          width: "50%",
          height: "2px",
          backgroundColor: color,
          borderRadius: "2px",
          transition: "background-color 0.3s",
        }}
      />
      <span
        style={{
          width: "100%",
          height: "2px",
          backgroundColor: color,
          borderRadius: "2px",
          transition: "background-color 0.3s",
        }}
      />
    </div>
  );
};

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Search State & Ref
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchPopupRef = useRef(null); // Ref for the search pop-up container
  const inputRef = useRef(null); // Ref to focus the input

  // State to track viewport width against the Tailwind 'lg' breakpoint (1024px)
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 1024);

  const SCROLL_THRESHOLD = 50;
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Filter suggestions based on searchTerm
  const filteredSuggestions = useMemo(() => {
    const normalizedTerm = searchTerm.toLowerCase().trim();

    if (!normalizedTerm) {
      // If empty, show a few key static suggestions
      return UNIQUE_SUGGESTION_TERMS.slice(0, 8); 
    }

    // Filter the terms based on the search input
    return UNIQUE_SUGGESTION_TERMS.filter(suggestion =>
      suggestion.toLowerCase().includes(normalizedTerm)
    ).slice(0, 8);
  }, [searchTerm]);

  // Navigate function for clicking a suggestion
  const handleSuggestionClick = (suggestion) => {
    const matchedPage = PAGES_AND_SEARCH_TERMS.find(p => p.term === suggestion);

    if (matchedPage) {
        // If the suggestion exactly matches a page title, navigate directly
        navigate(matchedPage.route);
    } else {
        // Otherwise, perform a standard search for the term
        navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    }

    setShowSearchPopup(false);
    setSearchTerm("");
  };
  
  // Handle form submission (pressing Enter)
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const normalizedTerm = searchTerm.trim();
    if (normalizedTerm) {
        const matchedPage = PAGES_AND_SEARCH_TERMS.find(
            p => p.term.toLowerCase() === normalizedTerm.toLowerCase()
        );

        if (matchedPage) {
            navigate(matchedPage.route);
        } else {
            // Standard search for property/general terms
            navigate(`/search?q=${encodeURIComponent(normalizedTerm)}`);
        }
        
        setShowSearchPopup(false);
        setSearchTerm("");
    }
  };


  // --- Effect Hooks (Unchanged) ---
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    const handleResize = () => setIsMobileView(window.innerWidth < 1024);

    handleScroll();
    document.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Effect for closing popups on outside click and focusing input (Unchanged)
  useEffect(() => {
    function handleClickOutside(event) {
      // Close search popup if clicked outside its area
      if (
        showSearchPopup &&
        searchPopupRef.current &&
        !searchPopupRef.current.contains(event.target)
      ) {
        setShowSearchPopup(false);
      }
    }

    if (showSearchPopup && inputRef.current) {
        // Auto-focus input when the search popup opens
        setTimeout(() => inputRef.current.focus(), 100); 
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSearchPopup]);


  const darkBackgroundPaths = [
    "/", "/services", "/aboutus", "/properties", "/companyoverview", "/corporategovernance", "/pgcoliving", "/sellproperties", "/primium", "/projects",
    "/leadershipteam", "/sustainability", "/register", "/premiumplans", "/broker", "/developer", "/rentproperties", "/luxuryproperties", "/affordable","/housekeeping","/interiordesign"
  ];

  const isOverDarkHero =
    !isScrolled && darkBackgroundPaths.includes(location.pathname);

  // Use this dynamic color for non-active icons
  const iconColor = isOverDarkHero ? "white" : "black"; 

  const getCurrentUrl = () => window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getCurrentUrl());
    alert("✅ Link Copied!");
    setShowShareMenu(false);
  };

  const handleSearchClick = () => {
    setShowSearchPopup(!showSearchPopup);
    setShowShareMenu(false); 
  };

  const handleShareClick = async () => {
    setShowSearchPopup(false); 

    if (isMobileView && navigator.share) {
      try {
        await navigator.share({
          title: "SpaceswalaS | Real Estate Platform",
          text: "Discover, buy, sell, or rent properties easily on SpaceswalaS.",
          url: getCurrentUrl(),
        });
        setShowShareMenu(false);
      } catch (error) {
        console.log("Native share failed, falling back to custom menu:", error);
        setShowShareMenu(!showShareMenu);
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  const shareOnSocialMedia = (platform) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("SpaceswalaS | Real Estate Platform");

    const shareUrls = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
      whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400");
    }
    setShowShareMenu(false);
  };

  // Utility buttons (Search, Share, Menu)
  const UtilityButton = ({
    icon: Icon,
    onClick,
    label,
    sizeClass = "w-10 h-10",
    iconSize = 22,
    active = false 
  }) => {
    // 💡 FIX: Calculate the final icon color to ensure visibility against the 'active' background (which is light grey/white).
    const finalIconColor = active ? 'black' : iconColor;

    return (
      <button
        className={`flex items-center justify-center ${sizeClass} rounded-full transition-all duration-300 group ${active ? 'bg-gray-100 dark:bg-gray-700' : 'hover:scale-110'}`}
        onClick={onClick}
        title={label}
      >
        <Icon
          size={iconSize}
          className={`transition-colors duration-300`}
          // Use the calculated finalIconColor
          color={finalIconColor} 
        />
      </button>
    );
  };

  // Navbar menu items (Home, About, etc.)
  const MenuItem = ({ to, icon: Icon, label }) => {
    const baseTextColor = isOverDarkHero ? "text-white" : "text-gray-900";
    const hoverTextColor = isOverDarkHero
      ? "hover:text-blue-300"
      : "hover:text-blue-600";
    const iconColorClass = isOverDarkHero
      ? "text-white group-hover:text-blue-300"
      : "text-gray-700 group-hover:text-blue-600";
    const underlineColor = isOverDarkHero
      ? "after:bg-blue-300"
      : "after:bg-blue-600";

    return (
      <button
        onClick={() => navigate(to)}
        className={`relative flex items-center gap-2 px-3 py-1 font-medium text-base xl:text-lg transition-all duration-300 group font-inter ${baseTextColor} ${hoverTextColor}`}
      >
        <Icon size={18} className={`transition-colors duration-300 ${iconColorClass}`} />
        <span
          className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] ${underlineColor} after:transition-all after:duration-300 group-hover:after:w-full`}
        >
          {label}
        </span>
      </button>
    );
  };

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-inter ${
          isScrolled
            ? "bg-white/30 backdrop-blur-lg border-b border-gray-200 shadow-xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05] cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={spaceswalalogo} alt="SpacesWala Logo" className="h-20 sm:h-25" /> 
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 font-semibold font-inter">
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />
          
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter"
          >
            <span className="relative z-10 font-inter">Enquire Now</span>
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
          </button>
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center space-x-3 relative">
          
          {/* Share Button & Menu */}
          <div className="relative flex items-center">
            {/* The UtilityButton component now correctly handles the icon color when active */}
            <UtilityButton 
              icon={Share2} 
              onClick={handleShareClick} 
              label="Share Page" 
              active={showShareMenu} 
            />

            <AnimatePresence>
              {showShareMenu && !isMobileView && (
                <motion.div
                  initial={{ opacity: 0, x: 60, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute right-12 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-xl px-3 py-2 flex space-x-3 shadow-2xl z-50"
                >
                  {/* Social icons already have explicit text-colors, so they should be visible */}
                  <Linkedin size={20} className="cursor-pointer hover:scale-110 transition-transform text-blue-700" onClick={() => shareOnSocialMedia("linkedin")} />
                  <Facebook size={20} className="cursor-pointer hover:scale-110 transition-transform text-blue-600" onClick={() => shareOnSocialMedia("facebook")} />
                  <FaWhatsapp size={20} className="cursor-pointer hover:scale-110 transition-transform text-green-500" onClick={() => shareOnSocialMedia("whatsapp")} />
                  <Copy size={20} className="cursor-pointer hover:scale-110 transition-transform text-gray-500" onClick={handleCopyLink} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search Button (Toggles the pop-up) */}
          <UtilityButton 
            icon={Search} 
            onClick={handleSearchClick} 
            label="Search" 
            active={showSearchPopup} 
          />

          {/* ✅ Compact Search Pop-up with Suggestions */}
          <AnimatePresence>
            {showSearchPopup && (
              <motion.div
                ref={searchPopupRef} // Attach ref here for click-outside logic
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                // Styling for the compact dropdown container
                className="absolute right-0 top-full mt-2 w-72 sm:w-80 md:w-96 p-4 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 origin-top-right"
              >
                {/* Search Input Bar */}
                <form onSubmit={handleSearchSubmit} className="relative mb-4">
                  <div className="flex items-center border-b border-gray-200 focus-within:border-gray-400 transition-colors duration-200">
                    <Search size={22} className="text-gray-500 mr-4 flex-shrink-0" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      // Updated placeholder text
                      placeholder="Search Pages, Properties, Services..."
                      className="flex-grow py-3 text-lg text-gray-800 focus:outline-none placeholder:text-gray-400"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        className="p-1 text-gray-500 hover:text-gray-800 flex-shrink-0 ml-4 transition-colors"
                        title="Clear Search"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                </form>

                {/* Suggestions/Results Area */}
                <div className="pt-2 max-h-60 overflow-y-auto">
                  <h3 className="text-sm font-semibold text-gray-500 mb-3 ml-2">
                    Pages & Search Terms
                  </h3>
                  {filteredSuggestions.length > 0 ? (
                    <ul className="space-y-1">
                      {filteredSuggestions.map((suggestion) => (
                        <li 
                          key={suggestion}
                          className="cursor-pointer px-4 py-2 text-base text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-150"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="p-4 text-sm text-gray-500 text-center">
                      No matching pages or terms found.
                    </p>
                  )}
                </div>

                {/* Optional: Add a link to perform a full search */}
                {searchTerm.trim() && (
                    <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full text-sm font-semibold text-blue-600 mt-4 pt-2 border-t border-gray-100 hover:text-blue-700 transition-colors"
                    >
                        Search for "{searchTerm}"
                    </button>
                )}

              </motion.div>
            )}
          </AnimatePresence>

          {/* Sidebar Toggle (Mobile View) */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden flex items-center justify-center w-12 h-12"
            title="Open Mobile Menu"
          >
            <HamburgerIcon size={28} color={iconColor} />
          </button>
          
          {/* Sidebar Toggle (Desktop View) using the custom HamburgerIcon */}
          <button
            onClick={toggleSidebar}
            className="hidden lg:flex items-center justify-center w-10 h-10"
            title="Open Desktop Menu"
          >
            <HamburgerIcon size={24} color={iconColor} />
          </button>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <style>{`
        @keyframes border-spin {
          0% { clip-path: inset(0 100% 0 0); }
          25% { clip-path: inset(0 0 100% 0); }
          50% { clip-path: inset(100% 0 0 0); }
          75% { clip-path: inset(0 0 0 100%); }
          100% { clip-path: inset(0 100% 0 0); }
        }
        .animate-border-spin {
          animation: border-spin 3s linear infinite;
        }
      `}</style>
    </>
  );
}

export default Navbar;