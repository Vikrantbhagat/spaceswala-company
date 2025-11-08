import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Building2,
  Globe2,
  UserCircle,
  Search,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";
import ShareMenu from "./ShareMenu"; // ✅ Imported new ShareMenu component

// --- SEARCHABLE PAGES AND TERMS ---
const PAGES_AND_SEARCH_TERMS = [
  { term: "Home", route: "/" },
  { term: "Properties for Sale", route: "/properties" },
  { term: "Property Details", route: "/propertydetails" },
  { term: "Buy Residential", route: "/buyresidential" },
  { term: "Services", route: "/services" },
  { term: "About Us", route: "/aboutus" },
  { term: "Contact Us", route: "/contactus" },
  { term: "Pay Rent", route: "/payrent" },
  { term: "Blog Articles", route: "/blog" },
  { term: "Enquiry Form", route: "/enquiry" },
  { term: "View Projects", route: "/projects" },
  { term: "Login", route: "/login" },
  { term: "Register Account", route: "/register" },
  { term: "Customer Dashboard", route: "/customerpanel" },
  { term: "Broker Panel", route: "/brokerpanel" },
  { term: "Developer Plans", route: "/developer" },
  { term: "Broker Plans", route: "/broker" },
  { term: "Owner Plans", route: "/owner" },
  { term: "Premium Plans", route: "/premiumplans" },
  { term: "Pricing", route: "/pricing" },
  { term: "Company Overview", route: "/companyoverview" },
  { term: "Leadership Team", route: "/leadershipteam" },
  { term: "Sustainability", route: "/sustainability" },
  { term: "Corporate Governance", route: "/corporategovernance" },
];

const UNIQUE_SUGGESTION_TERMS = Array.from(
  new Set(PAGES_AND_SEARCH_TERMS.map((p) => p.term))
);

// ✅ Hamburger Icon
const HamburgerIcon = ({ size = 28, color = "white" }) => (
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
    {[1, 2, 3].map((_, i) => (
      <span
        key={i}
        style={{
          width: i === 1 ? "50%" : "100%",
          height: "2px",
          backgroundColor: color,
          borderRadius: "2px",
          transition: "background-color 0.3s",
        }}
      />
    ))}
  </div>
);

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchPopupRef = useRef(null);
  const inputRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 1024);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const SCROLL_THRESHOLD = 50;

  // ✅ Filter suggestions
  const filteredSuggestions = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return UNIQUE_SUGGESTION_TERMS.slice(0, 8);
    return UNIQUE_SUGGESTION_TERMS.filter((s) =>
      s.toLowerCase().includes(term)
    ).slice(0, 8);
  }, [searchTerm]);

  const handleSuggestionClick = (suggestion) => {
    const page = PAGES_AND_SEARCH_TERMS.find((p) => p.term === suggestion);
    if (page) navigate(page.route);
    else navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setShowSearchPopup(false);
    setSearchTerm("");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) return;
    const page = PAGES_AND_SEARCH_TERMS.find(
      (p) => p.term.toLowerCase() === term.toLowerCase()
    );
    if (page) navigate(page.route);
    else navigate(`/search?q=${encodeURIComponent(term)}`);
    setShowSearchPopup(false);
    setSearchTerm("");
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    const handleResize = () => setIsMobileView(window.innerWidth < 1024);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        showSearchPopup &&
        searchPopupRef.current &&
        !searchPopupRef.current.contains(e.target)
      ) {
        setShowSearchPopup(false);
      }
    };
    if (showSearchPopup && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showSearchPopup]);

  const darkBackgroundPaths = [
    "/",
    "/services",
    "/aboutus",
    "/properties",
    "/companyoverview",
    "/corporategovernance",
    "/pgcoliving",
    "/sellproperties",
    "/primium",
    "/projects",
    "/leadershipteam",
    "/sustainability",
    "/register",
    "/premiumplans",
    "/broker",
    "/developer",
    "/rentproperties",
    "/luxuryproperties",
    "/featuredproperties",
    "/affordable",
    "/housekeeping",
    "/interiordesign",
    "/privacypolicy",
    "/termsconditions",
<<<<<<< HEAD
    "/investorrelations",
    "/featuredproperties",
    "/packages"
=======
    "/investorrelations" ,
    "/commercial",
>>>>>>> 2106927e131a835d1d359832d1463148eb3f029b
  ];

  const isOverDarkHero =
    !isScrolled && darkBackgroundPaths.includes(location.pathname);

  const iconColor = isOverDarkHero ? "white" : "black";

  const UtilityButton = ({
    icon: Icon,
    onClick,
    label,
    active = false,
    sizeClass = "w-10 h-10",
  }) => {
    const finalIconColor = active ? "black" : iconColor;
    return (
      <button
        onClick={onClick}
        title={label}
        className={`flex items-center justify-center ${sizeClass} rounded-full transition-all ${
          active
            ? "bg-gray-100 dark:bg-gray-700"
            : "hover:scale-110 duration-300"
        }`}
      >
        <Icon color={finalIconColor} size={22} />
      </button>
    );
  };

  const MenuItem = ({ to, icon: Icon, label }) => {
    const baseColor = isOverDarkHero ? "text-white" : "text-gray-900";
    const hoverColor = isOverDarkHero
      ? "hover:text-blue-300"
      : "hover:text-blue-600";
    const iconClass = isOverDarkHero
      ? "text-white group-hover:text-blue-300"
      : "text-gray-700 group-hover:text-blue-600";
    const underline = isOverDarkHero
      ? "after:bg-blue-300"
      : "after:bg-blue-600";
    return (
      <button
        onClick={() => navigate(to)}
        className={`relative flex items-center gap-2 px-3 py-1 font-medium text-base xl:text-lg transition-all group ${baseColor} ${hoverColor}`}
      >
        <Icon size={18} className={iconClass} />
        <span
          className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] ${underline} after:transition-all group-hover:after:w-full`}
        >
          {label}
        </span>
      </button>
    );
  };

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all ${
          isScrolled
            ? "bg-white/30 backdrop-blur-lg border-b border-gray-200 shadow-xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer hover:scale-[1.05] transition"
          onClick={() => navigate("/")}
        >
          <img src={spaceswalalogo} alt="SpacesWala" className="h-20" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-4 font-semibold relative">
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />

          {/* Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className="ml-4 relative px-4 py-2.5 rounded-xl font-semibold text-white 
                         bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#ec4899] 
                         shadow-lg overflow-hidden transition-all hover:-translate-y-[2px]"
            >
              <span className="relative z-10 flex items-center gap-2">
                New Services
              </span>
              <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>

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
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-full mt-3 flex flex-col 
                             bg-white shadow-2xl border border-gray-200 
                             rounded-xl w-52 py-2 z-50"
                >
                  {[
                    {
                      label: "🧹 Housekeeping",
                      path: "/housekeeping",
                      gradient: "from-blue-500 to-cyan-400",
                    },
                    {
                      label: "🏠 Interior Design",
                      path: "/interiordesign",
                      gradient: "from-purple-500 to-pink-500",
                    },
                  ].map((item) => (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className="relative px-5 py-2.5 text-gray-800 text-left font-medium transition group/item"
                    >
                      <span
                        className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover/item:opacity-100 transition-opacity`}
                      ></span>
                      <span className="relative z-10 group-hover/item:text-white">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <MenuItem to="/aboutus" icon={UserCircle} label="About" />

          {/* Enquiry button with added spacing */}
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-8 relative px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter"
          >
            <span className="relative z-10 font-inter">Enquire Now</span>
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>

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
          </button>
        </div>

        {/* Right Utility Buttons with extra spacing */}
        <div className="flex items-center space-x-2 relative pr-2 lg:pr-4">
          {/* ✅ New Share Component */}
          <ShareMenu iconColor={iconColor} isMobileView={isMobileView} />

          {/* Search Button */}
          <UtilityButton
            icon={Search}
            onClick={() => setShowSearchPopup(!showSearchPopup)}
            label="Search"
            active={showSearchPopup}
          />

          {/* Search Popup */}
          <AnimatePresence>
            {showSearchPopup && (
              <motion.div
                ref={searchPopupRef}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border p-4 z-50"
              >
                <form onSubmit={handleSearchSubmit} className="relative mb-3">
                  <div className="flex items-center border-b border-gray-200">
                    <Search size={22} className="text-gray-500 mr-3" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search Pages, Properties, Services..."
                      className="flex-grow py-2 text-gray-800 outline-none"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        className="text-gray-500 hover:text-gray-800"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                </form>
                <div className="max-h-60 overflow-y-auto">
                  {filteredSuggestions.map((s) => (
                    <div
                      key={s}
                      onClick={() => handleSuggestionClick(s)}
                      className="px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sidebar Buttons */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden flex items-center justify-center w-12 h-12"
          >
            <HamburgerIcon size={28} color={iconColor} />
          </button>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="hidden lg:flex items-center justify-center w-10 h-10"
          >
            <HamburgerIcon size={24} color={iconColor} />
          </button>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <style>{`
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;