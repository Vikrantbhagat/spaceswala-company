import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Home,
} from "lucide-react";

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
  {
    title: "Services",
    subItems: [],
    link: "/services",
  },
  {
    title: "Properties",
    subItems: [],
    link: "/properties",
  },
  {
    title: "About",
    subItems: [],
    link: "/aboutus",
  },
];

const MegaSidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  // Simplified mobile check for Tailwind's 'sm' breakpoint (640px)
  const isMobile = window.innerWidth < 640; 

  const getColumns = (items, numCols = 3) => {
    // Force 1 column on mobile for better stacking
    const actualCols = isMobile ? 1 : numCols; 
    const cols = Array.from({ length: actualCols }, () => []);
    items.forEach((item, idx) => {
      cols[idx % actualCols].push(item);
    });
    return cols;
  };

  const handleFullScreenClick = () => {
    setActiveItem(null);
    onClose();
  };

  const handleRedirect = (subItem) => {
    const routes = {
      "Owner Signup": "/register",
      "Broker Signup": "/register",
      "Developer Signup": "/register",
      "Owner Login": "/login",
      "Broker Login": "/login",
      "Developer Login": "/login",
      "Owner Membership": "/owner",
      "Broker Membership": "/broker",
      "Developer Membership": "/developer",
      "Benefits for Members": "/primium",
      "Pricing & Plans": "/primium",
      Premium: "/primium",
      "Company Overview": "/companyoverview",
      Sustainability: "/sustainability",
      "Corporate Governance": "/corporategovernance",
      "Contact Us": "/contact",
      "Buy Properties": "/buyresidential",
      "Rent Properties": "/rentproperties",
      "Buy Commercial spaces": "/commercial",
      "New Projects": "/projects",
      "Luxury Apartments": "/luxuryproperties",
      "Affordable Housing": "/affordable",
      "Featured Properties": "/featuredproperties",
      "PG/Co-living": "/pgcoliving",
      "Sell Properties": "/sellproperties",
      Housekeeping: "/housekeeping",
      InteriorDesign: "/interiordesign",
    };

    if (routes[subItem]) {
      navigate(routes[subItem]);
      window.scrollTo({ top: 0, behavior: "smooth" });
      onClose();
    }
  };

  // --- Start Rendering ---
  return (
    <>
      {/* Background Overlay */}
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
                {/* On mobile, show the active title, otherwise show "Menu" */}
                {activeItem && isMobile && menuData.find(item => item.title === activeItem)?.subItems.length > 0 ? activeItem : "Menu"}
              </h2>
              <button
                onClick={() =>
                  activeItem && isMobile 
                    ? setActiveItem(null) // Go back to main menu view on mobile
                    : handleFullScreenClick() // Close sidebar entirely
                }
                className="p-1.5 hover:bg-gray-100 rounded-sm transition-colors"
              >
                {/* Show back arrow on mobile when a sub-menu is open, otherwise show X */}
                {activeItem && isMobile && menuData.find(item => item.title === activeItem)?.subItems.length > 0 ? (
                    <ArrowLeft size={20} className="text-gray-800" />
                ) : (
                    <X size={20} className="text-gray-800" />
                )}
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 flex flex-col w-full overflow-y-auto px-4 sm:px-6 py-6 pb-24">
              {/* Home Link (Mobile Only) */}
              {isMobile && !activeItem && (
                <div
                  onClick={() => {
                    navigate("/");
                    onClose();
                  }}
                  className="flex items-center gap-3 px-5 py-4 mb-4 bg-blue-100 text-blue-600 font-semibold rounded-lg hover:bg-blue-200 transition-all cursor-pointer"
                >
                  <Home size={20} />
                  Home
                </div>
              )}

              {menuData.map((item) => {
                const isUnbold =
                  item.title === "Services" ||
                  item.title === "Properties" ||
                  item.title === "About";
                
                // On mobile, if an item is active, hide all other main items
                // UNLESS the active item has no subItems (like "Services")
                if (
                    isMobile && activeItem && 
                    item.title !== activeItem && 
                    menuData.find(i => i.title === activeItem)?.subItems.length > 0
                ) {
                    return null;
                }

                return (
                  <div
                    key={item.title}
                    className="relative w-full mb-0 sm:mb-4"
                    onMouseEnter={() => !isMobile && setActiveItem(item.title)}
                    onMouseLeave={() => !isMobile && setActiveItem(null)}
                  >
                    {/* Main Menu Item */}
                    <div
                      className={`flex items-center justify-between px-5 py-4 cursor-pointer rounded transition-all 
                        ${activeItem === item.title ? "bg-gray-200/50" : "hover:bg-gray-100"}
                        ${isMobile && activeItem ? "hidden sm:flex" : ""}` // Hide main item on mobile when a sub-menu is open
                      }
                      onClick={() => {
                        if (item.link) {
                          navigate(item.link);
                          onClose();
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        } else if (item.subItems.length > 0) {
                          // Toggle active item
                          setActiveItem(activeItem === item.title ? null : item.title);
                        } else if (isMobile) {
                            // If it's a mobile link with no subitems, redirect and close
                            navigate(item.link);
                            onClose();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                    >
                      <span
                        className={`text-gray-800 tracking-wide text-base sm:text-lg ${
                          isUnbold ? "font-normal" : "font-bold"
                        }`}
                      >
                        {item.title}
                      </span>
                      {item.subItems.length > 0 && (
                          <ArrowRight
                            size={18}
                            className={`text-blue-500 hover:text-blue-600 transition-colors ${activeItem === item.title ? 'rotate-90 sm:rotate-0' : ''}`}
                          />
                      )}
                    </div>

                    {/* Submenu */}
                    <AnimatePresence>
                      {activeItem === item.title &&
                        item.subItems &&
                        item.subItems.length > 0 && (
                          <motion.div
                            // Mobile: Nested accordion (height animation)
                            initial={isMobile ? { opacity: 0, height: 0 } : { opacity: 0, x: -20 }}
                            animate={isMobile ? { opacity: 1, height: "auto" } : { opacity: 1, x: 0 }}
                            exit={isMobile ? { opacity: 0, height: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.25, height: { duration: 0.3 } }}
                            
                            // Styling based on view
                            className={`
                              ${isMobile ? "relative w-full overflow-hidden" : "fixed top-0 left-0 h-full bg-white shadow-2xl z-40"}
                            `}
                            style={{
                              // Desktop fixed panel width
                              width: isMobile ? "100%" : "calc(100vw - 24rem)", 
                            }}
                          >
                            <div 
                              className={isMobile ? "px-0 pb-4" : "px-6 py-6 sm:py-8 w-full h-full overflow-auto"}
                              style={isMobile ? { marginTop: '-1rem' } : {}}
                            >
                                {/* Mobile back button/title is now in the header, so this is just the content on mobile */}
                                {!isMobile && (
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                                        {item.title}
                                    </h2>
                                )}

                                <div
                                    className={`${
                                        isMobile
                                            ? "flex flex-col space-y-1 mt-2" // Mobile-specific styling for nested items
                                            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-gray-200 pt-4"
                                    }`}
                                >
                                    {getColumns(item.subItems).map(
                                    (col, colIdx) => (
                                        <div key={colIdx} className="flex flex-col">
                                        {col.map((sub, idx) => (
                                            <a
                                            key={idx}
                                            href="#"
                                            className="group py-3 px-4 text-gray-700 text-sm hover:text-blue-600 hover:bg-gray-50 rounded flex items-center justify-between transition-all"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleRedirect(sub);
                                            }}
                                            >
                                            {sub}
                                            <ArrowRight
                                                size={14}
                                                className="text-blue-500 group-hover:text-blue-600"
                                            />
                                            </a>
                                        ))}
                                        </div>
                                    )
                                    )}
                                </div>
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Enquire Now Button */}
              <button
                onClick={() => {
                  navigate("/enquiry");
                  onClose(); 
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="mx-auto w-[160px] px-5 py-3 bg-blue-600 text-white rounded-md text-sm font-semibold shadow-md hover:bg-blue-700 transition-all duration-300 mt-8"
              >
                Enquire Now
              </button>

              {/* Modal Form (Unchanged - Note: showForm is never set to true in this file) */}
              <AnimatePresence>
                {showForm && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 px-4"
                  >
                    <motion.div
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 20 }}
                      className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 sm:p-8 relative"
                    >
                      <button
                        onClick={() => setShowForm(false)}
                        className="absolute top-3 right-3 text-gray-600 hover:text-gray-800"
                      >
                        <X size={20} />
                      </button>

                      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                        Enquiry Form
                      </h2>

                      <form className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name
                          </label>
                          <input
                            type="text"
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Enter your email"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Message
                          </label>
                          <textarea
                            rows="3"
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Type your enquiry..."
                          ></textarea>
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-blue-600 text-white py-2.5 rounded-md font-semibold hover:bg-blue-700 transition-all"
                        >
                          Submit
                        </button>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Social Icons */}
              <div className="mt-8 border-t border-gray-300 pt-6 pb-8">
                <div className="flex items-center justify-center gap-6 text-gray-600">
                  <Instagram className="text-pink-500 hover:text-pink-600" />
                  <Facebook className="text-blue-700 hover:text-blue-600" />
                  <Twitter className="text-sky-400 hover:text-sky-500" />
                  <Linkedin className="text-blue-600 hover:text-blue-700" />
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