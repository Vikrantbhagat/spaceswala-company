import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

// ✅ Hamburger icon that adapts color dynamically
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

  const SCROLL_THRESHOLD = 50;
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  const darkBackgroundPaths = [
    "/",
    "/services",
    "/aboutus",
    "/properties",
    "/companyoverview",
    "/corporategovernance",
    "/leadershipteam",
    "/sustainability",
    "/register",
    "/primium",
    "/broker",
    "/developer",
  ];

  const isOverDarkHero =
    !isScrolled && darkBackgroundPaths.includes(location.pathname);

  const iconColor = isOverDarkHero ? "white" : "black"; // ✅ Dynamic icon color

  const getCurrentUrl = () => window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getCurrentUrl());
    alert("✅ Link Copied!");
    setShowShareMenu(false);
  };

  const handleSearchClick = () => navigate("/search");
  const handleShareClick = () => setShowShareMenu(!showShareMenu);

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

  // ✅ Utility buttons (Search, Share, Menu)
  const UtilityButton = ({
    icon: Icon,
    onClick,
    label,
    sizeClass = "w-10 h-10",
    iconSize = 22,
  }) => (
    <button
      className={`flex items-center justify-center ${sizeClass} rounded-full transition-all duration-300 group hover:scale-110`}
      onClick={onClick}
      title={label}
    >
      <Icon
        size={iconSize}
        className={`transition-colors duration-300`}
        color={iconColor}
      />
    </button>
  );

  // ✅ Navbar menu items (Home, About, etc.)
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
          {/* Share Button */}
          <div className="relative flex items-center">
            <UtilityButton icon={Share2} onClick={handleShareClick} label="Share Page" />

            <AnimatePresence>
              {showShareMenu && (
                <motion.div
                  initial={{ opacity: 0, x: 60, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute right-12 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 flex space-x-3 shadow-lg z-50"
                >
                  <Linkedin
                    size={20}
                    className="cursor-pointer hover:scale-110 transition-transform"
                    color={iconColor}
                    onClick={() => shareOnSocialMedia("linkedin")}
                  />
                  <Facebook
                    size={20}
                    className="cursor-pointer hover:scale-110 transition-transform"
                    color={iconColor}
                    onClick={() => shareOnSocialMedia("facebook")}
                  />
                  <FaWhatsapp
                    size={20}
                    className="cursor-pointer hover:scale-110 transition-transform"
                    color={iconColor}
                    onClick={() => shareOnSocialMedia("whatsapp")}
                  />
                  <Copy
                    size={20}
                    className="cursor-pointer hover:scale-110 transition-transform"
                    color={iconColor}
                    onClick={handleCopyLink}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search Button */}
          <UtilityButton icon={Search} onClick={handleSearchClick} label="Search" />

          {/* Sidebar Toggle */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden flex items-center justify-center w-12 h-12"
            title="Open Menu"
          >
            <HamburgerIcon size={28} color={iconColor} />
          </button>
          <button
            onClick={toggleSidebar}
            className="hidden lg:flex items-center justify-center w-10 h-10"
            title="Open Menu"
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
