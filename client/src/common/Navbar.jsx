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
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchPopupRef = useRef(null);
  const inputRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 1024);
  const [dropdownOpen, setDropdownOpen] = useState(false); // ✅ Added

  const SCROLL_THRESHOLD = 50;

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
    "/affordable",
    "/housekeeping",
    "/interiordesign",
  ];

  const isOverDarkHero =
    !isScrolled && darkBackgroundPaths.includes(location.pathname);

  const iconColor = isOverDarkHero ? "white" : "black";

  const getCurrentUrl = () => window.location.href;
  const handleCopyLink = () => {
    navigator.clipboard.writeText(getCurrentUrl());
    alert("✅ Link Copied!");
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
      } catch (e) {
        console.log("Share failed:", e);
      }
    } else setShowShareMenu(!showShareMenu);
  };

  const shareOnSocialMedia = (platform) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("SpaceswalaS | Real Estate Platform");
    const shareUrls = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
      whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
    };
    window.open(shareUrls[platform], "_blank", "width=600,height=400");
    setShowShareMenu(false);
  };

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
        <div className="hidden lg:flex items-center space-x-8 font-semibold relative">
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />

          {/* ✅ Stable Dropdown with Animation */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={(e) => {
                const btn = e.currentTarget;
                const ripple = document.createElement("span");
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                ripple.style.position = "absolute";
                ripple.style.borderRadius = "9999px";
                ripple.style.pointerEvents = "none";
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                ripple.style.background = "rgba(255,255,255,0.4)";
                ripple.style.transform = "scale(0)";
                ripple.style.animation = "ripple 0.6s linear";
                btn.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
              }}
              className="ml-4 relative px-6 py-2.5 rounded-xl font-semibold text-white 
                         bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#ec4899] 
                         shadow-lg overflow-hidden transition-all hover:-translate-y-[2px]"
            >
              <span className="relative z-10 flex items-center gap-2">
                New Services
              </span>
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
           
    {/* Enquiry button */}
         <button 
  onClick={() => navigate("/enquiry")}
  className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter"
>
  <span className="relative z-10 font-inter">Enquire Now</span>
  <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>

  {/* Button border spin animation */}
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

        {/* Utility Buttons */}
        <div className="flex items-center space-x-3 relative">
          <div className="relative flex items-center">
            <UtilityButton
              icon={Share2}
              onClick={handleShareClick}
              label="Share"
              active={showShareMenu}
            />
            <AnimatePresence>
              {showShareMenu && !isMobileView && (
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60 }}
                  className="absolute right-12 bg-white border rounded-xl px-3 py-2 flex space-x-3 shadow-2xl"
                >
                  <Linkedin
                    size={20}
                    className="cursor-pointer text-blue-700"
                    onClick={() => shareOnSocialMedia("linkedin")}
                  />
                  <Facebook
                    size={20}
                    className="cursor-pointer text-blue-600"
                    onClick={() => shareOnSocialMedia("facebook")}
                  />
                  <FaWhatsapp
                    size={20}
                    className="cursor-pointer text-green-500"
                    onClick={() => shareOnSocialMedia("whatsapp")}
                  />
                  <Copy
                    size={20}
                    className="cursor-pointer text-gray-500"
                    onClick={handleCopyLink}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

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

          {/* Sidebar Toggles */}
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
