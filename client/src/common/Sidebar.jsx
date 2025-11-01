import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Instagram, Facebook, Twitter, Linkedin, Home } from "lucide-react";

// --- Menu Data (Updated to enable direct click navigation) ---
const menuData = [
  {
    title: "Signup",
    subItems: ["Owner Signup", "Broker Signup", "Developer Signup"],
  },
  {
    title: "Login",
    subItems: ["Owner Login", "Broker Login", "Developer Login"],
  },

  {
    title: "Properties",
    subItems: [], // Removed subItems to force direct navigation on click/tap
    link: "/properties" // ✅ Direct navigation path
  },

  {
    title: "Services",
    subItems: [], // Removed subItems to force direct navigation on click/tap
    link: "/services" // ✅ Direct navigation path
  },
  {
    title: "Explore Properties",
    subItems: [
      "Buy Properties",
      "Rent Properties",
      "Buy Commercial spaces",
      "New Projects",
      "Luxury Apartments",
      "Affordable Housing",
      "Featured Properties",
      "PG/Co-living",
      "Sell Properties",
    ],
    link: "/properties",
  },
  {
    title: "About Us",
    subItems: [
      "Company Overview",
      "Sustainability",
      "Corporate Governance",
      "Contact Us",
    ],
  },
  {
    title: "Get Memberships",
    subItems: [
      "Owner Membership",
      "Broker Membership",
      "Developer Membership",
      "Benefits for Members",
      "Pricing & Plans",
      "Premium",
    ],
  },
  {
    title: "New Services",
    subItems: ["Housekeeping", "InteriorDesign"],
  },
];

const MegaSidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState(null);
  const navigate = useNavigate();

  const isMobile = window.innerWidth < 640;

  const getColumns = (items, numCols = 3) => {
    const cols = Array.from({ length: numCols }, () => []);
    items.forEach((item, idx) => {
      cols[idx % numCols].push(item);
    });
    return cols;
  };

  const handleFullScreenClick = () => {
    setActiveItem(null);
    onClose();
  };

  const handleRedirect = (subItem) => {
    switch (subItem) {
      case "Owner Signup":
      case "Broker Signup":
      case "Developer Signup":
        navigate("/register");
        break;

      case "Owner Login":
      case "Broker Login":
      case "Developer Login":
        navigate("/login");
        break;

      case "Owner Membership":
        navigate("/owner");
        break;
      case "Broker Membership":
        navigate("/broker");
        break;
      case "Developer Membership":
        navigate("/developer");
        break;
      case "Benefits for Members":
      case "Pricing & Plans":
      case "Premium":
        navigate("/primium");
        break;

      case "Company Overview":
        navigate("/companyoverview");
        break;
      case "Leadership Team":
        navigate("/leadershipteam");
        break;
      case "Sustainability":
        navigate("/sustainability");
        break;
      case "Corporate Governance":
        navigate("/corporategovernance");
        break;
      case "Careers":
        navigate("/aboutus");
        break;
      case "Contact Us":
        navigate("/contact");
        break;

      case "Buy Properties":
        navigate("/buyresidential");
        break;
      case "Rent Properties":
        navigate("/rentproperties");
        break;
      case "Buy Commercial spaces":
        navigate("/commercial");
        break;
      case "New Projects":
        navigate("/projects");
        break;
      case "Luxury Apartments":
        navigate("/luxuryproperties");
        break;
      case "Affordable Housing":
        navigate("/affordable");
        break;
      case "Featured Properties":
        navigate("/featuredproperties");
        break;
      case "PG/Co-living":
        navigate("/pgcoliving");
        break;
      case "Sell Properties":
        navigate("/sellproperties");
        break;

      case "Housekeeping":
        navigate("/housekeeping");
        break;
      case "InteriorDesign":
        navigate("/interiordesign");
        break;

      default:
        break;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/20 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleFullScreenClick}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full shadow-2xl z-50 flex flex-col w-full sm:w-96"
            style={{
              backgroundColor: "#fff",
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 8px)",
              backgroundSize: "10px 10px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-300">
              <h2 className="text-base font-normal text-gray-800 tracking-tight">
                {activeItem && isMobile ? activeItem : "Menu"}
              </h2>
              <button
                onClick={() =>
                  activeItem && isMobile
                    ? setActiveItem(null)
                    : handleFullScreenClick()
                }
                className="p-1.5 hover:bg-gray-100 rounded-sm transition-colors"
              >
                <X size={20} className="text-gray-800" />
              </button>
            </div>

            {/* Menu Items Container */}
            <div className="flex-1 flex flex-col w-full overflow-auto px-4 sm:px-6 py-6">
              
              {/* ✅ Home (Only Mobile) - Visible only on main menu page */}
                {isMobile && !activeItem && (
                <div
                  className="flex items-center justify-between px-5 py-4 mb-4 cursor-pointer rounded hover:bg-gray-100 transition-all border-b border-gray-200"
                  onClick={() => {
                    navigate("/");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    onClose();
                  }}
                >
                    <div className="flex items-center gap-3">
                        <Home size={20} className="text-blue-500" />
                        <span className="text-gray-800 font-sans font-bold tracking-wide leading-relaxed text-base sm:text-lg">
                            Home
                        </span>
                    </div>
                  <ArrowRight
                    size={18}
                    className="text-blue-500 hover:text-blue-600 transition-colors"
                  />
                </div>
              )}

              {/* Menu Mapping */}
              {menuData.map((item) => {
                // Hide other main items if a sub-menu is active in mobile
                if (isMobile && activeItem && activeItem !== item.title)
                  return null;

                return (
                  <div
                    key={item.title}
                    className="relative w-full mb-4"
                    onMouseEnter={() => !isMobile && setActiveItem(item.title)}
                    onMouseLeave={() => !isMobile && setActiveItem(null)}
                  >
                    {/* Main Menu Item Title */}
                    {!activeItem || !isMobile ? (
                      <div
                        className="flex items-center justify-between px-5 py-4 cursor-pointer rounded hover:bg-gray-100 transition-all"
                        onClick={() => {
                          if (item.subItems.length > 0) { // Check if it has sub-items to open the panel
                            setActiveItem(item.title);
                          } else if (item.link) { // Otherwise, navigate if a link is present
                            navigate(item.link);
                            onClose(); // Close sidebar on direct navigation
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }
                        }}
                      >
                        <span className="text-gray-800 font-sans font-bold tracking-wide leading-relaxed text-base sm:text-lg">
                          {item.title}
                        </span>
                        <ArrowRight
                          size={18}
                          className="text-blue-500 hover:text-blue-600 transition-colors"
                        />
                      </div>
                    ) : null}

                    {/* SubItems Mega Menu/Panel */}
                    <AnimatePresence>
                      {activeItem === item.title && item.subItems.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.25 }}
                          className={`${
                            isMobile
                              ? "relative w-full h-full bg-white"
                              : "fixed top-0 left-0 h-full bg-white shadow-2xl z-40"
                          }`}
                          style={{
                            width: isMobile ? "100%" : "calc(100vw - 24rem)",
                          }}
                        >
                          <div className="px-6 py-8 w-full h-full overflow-auto">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold italic tracking-wide leading-relaxed text-gray-800 mb-8">
                              {item.title}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-gray-200 pt-4">
                              {getColumns(item.subItems).map((col, colIdx) => (
                                <div key={colIdx} className="flex flex-col">
                                  {col.map((sub, idx) => (
                                    <a
                                      key={idx}
                                      href="#"
                                      className={`group py-4 px-4 text-gray-700 text-sm font-normal hover:text-blue-600 hover:bg-gray-50 rounded flex items-center justify-between font-sans transition-all ${
                                        idx < col.length - 1
                                          ? "border-b border-gray-200"
                                          : ""
                                      }`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleRedirect(sub);
                                      }}
                                    >
                                      {sub}
                                      <ArrowRight
                                        size={14}
                                        className="text-blue-500 group-hover:text-blue-600 transition-colors"
                                      />
                                    </a>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* ✅ Enquire Now (Only Mobile) - Visible only on main menu page */}
              {isMobile && !activeItem && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => {
                      navigate("/enquiry");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      onClose();
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all w-3/4"
                  >
                    Enquire Now
                  </button>
                </div>
              )}

              {/* Social Links */}
              <div className="mt-8 border-t border-gray-300 pt-6">
                <div className="flex items-center justify-center gap-6 text-gray-600">
                  <a href="#">
                    <Instagram size={20} className="text-pink-500 hover:text-pink-600" />
                  </a>
                  <a href="#">
                    <Facebook size={20} className="text-blue-700 hover:text-blue-600" />
                  </a>
                  <a href="#">
                    <Twitter size={20} className="text-sky-400 hover:text-sky-500" />
                  </a>
                  <a href="#">
                    <Linkedin size={20} className="text-blue-600 hover:text-blue-700" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MegaSidebar;