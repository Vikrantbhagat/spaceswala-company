import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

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
      "Buy Residential",
      "Buy Commercial",
      "Rent Residential",
      "Rent Commercial",
      "New Projects",
      "Featured Properties",
      "Luxury Homes",
      "Affordable Housing",
      "Luxury Apartments and Flats",
    ],
    link: "/properties",
  },
  {
    title: "About Us",
    subItems: [
      "Company Overview",
      "Careers",
      "Contact Us",
      "Leadership Team",
      "Sustainability",
      "Corporate Governance",
    ],
    link: "/aboutus",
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
];

const MegaSidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState(null);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const navigate = useNavigate();

  const isMobile = window.innerWidth < 640; // mobile check

  const getColumns = (items, numCols = 3) => {
    const cols = Array.from({ length: numCols }, () => []);
    items.forEach((item, idx) => {
      cols[idx % numCols].push(item);
    });
    return cols;
  };

  const handleFullScreenClick = () => {
    setActiveItem(null);
    setIsSidebarVisible(true);
    onClose();
  };

  const handleRedirect = (subItem) => {
    switch (subItem) {
      // Signup
      case "Owner Signup":
        navigate("/register/owner");
        break;
      case "Broker Signup":
        navigate("/register/broker");
        break;
      case "Developer Signup":
        navigate("/register/developer");
        break;

      // Login
      case "Owner Login":
        navigate("/login/owner");
        break;
      case "Broker Login":
        navigate("/login/broker");
        break;
      case "Developer Login":
        navigate("/login/developer");
        break;

      // Membership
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

      default:
        break;
    }
    onClose();
  };

  return (
    <>
      {/* Full-screen overlay */}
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

      {/* Right Sidebar */}
      <AnimatePresence>
        {isOpen && isSidebarVisible && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="fixed top-0 right-0 h-full shadow-2xl z-50 flex flex-col w-full sm:w-80"
            style={{
              backgroundColor: "#f8f8f8",
              backgroundImage: `repeating-linear-gradient(
                45deg, 
                #e0e0e0, 
                #e0e0e0 1px, 
                #f8f8f8 1px, 
                #f8f8f8 8px
              )`,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 tracking-tight">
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

            {/* Menu Items */}
            <div className="flex-1 flex flex-col items-center w-full overflow-auto">
              {menuData.map((item) => {
                if (isMobile && activeItem && activeItem !== item.title)
                  return null;

                return (
                  <div
                    key={item.title}
                    className="relative w-full"
                    onMouseEnter={() =>
                      !isMobile && setActiveItem(item.title)
                    }
                    onMouseLeave={() => !isMobile && setActiveItem(null)}
                  >
                    {/* Main Menu */}
                    {!activeItem || !isMobile ? (
                      <div
                        className="flex items-center justify-between px-4 sm:px-5 py-3 cursor-pointer transition-all w-full group"
                        onClick={() =>
                          isMobile
                            ? setActiveItem(item.title)
                            : item.link && navigate(item.link)
                        }
                      >
                        <span className="text-gray-800 font-extrabold text-lg text-center flex-1 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </span>
                        <ArrowRight
                          size={20}
                          className="text-gray-400 group-hover:text-blue-600 transition-colors"
                        />
                      </div>
                    ) : null}

                    {/* SubItems */}
                    <AnimatePresence>
                      {activeItem === item.title && (
                        <motion.div
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.25 }}
                          className={`${
                            isMobile
                              ? "relative w-full h-full bg-white"
                              : "fixed top-0 left-0 h-full bg-white shadow-2xl z-40"
                          }`}
                          style={{
                            width: isMobile ? "100%" : "calc(100vw - 20rem)",
                          }}
                        >
                          <div className="px-4 sm:px-10 py-6 w-full h-full overflow-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 w-full h-full">
                              {getColumns(item.subItems).map((col, colIdx) => (
                                <div key={colIdx} className="flex flex-col gap-2">
                                  {col.map((sub, idx) => (
                                    <a
                                      key={idx}
                                      href="#"
                                      className="py-2 px-2 text-gray-800 text-lg font-bold hover:text-blue-600 hover:bg-gray-100 rounded-md flex items-center justify-between transition-all"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleRedirect(sub);
                                      }}
                                    >
                                      {sub}
                                      <ArrowRight
                                        size={16}
                                        className="text-gray-400 group-hover:text-blue-600 transition-colors"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MegaSidebar;
