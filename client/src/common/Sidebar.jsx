import React, { useState, useEffect } from "react";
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
import buyProperties from "../assets/images/buy-properties.jpg"
import commercialProperties from "../assets/images/commercial.jpg"
import rentProperties from "../assets/images/rent-properties.jfif"
import sellProperties from "../assets/images/sell-properties.jpeg"
import luxuryProperties from "../assets/images/luxury-properties.jpeg"

const menuData = [
  { 
    title: "Navigate your next", 
    subItems: [
      "Buy Properties",
      "Rent Properties",
      "Buy Commercial Properties",
      "Sell Properties",
      "Luxury Apartments"
    ] 
  },
  { title: "Signup", subItems: ["Owner Signup", "Broker Signup", "Developer Signup"] },
  { title: "Login", subItems: ["Owner Login", "Broker Login", "Developer Login"] },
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
  { title: "New Services", subItems: ["Housekeeping", "InteriorDesign"] },
  {
    title: "About Us",
    subItems: ["Company Overview", "Sustainability", "Corporate Governance", "Contact Us"],
  },
  { title: "Services", subItems: [], link: "/services" },
  { title: "Properties", subItems: [], link: "/properties" },
  { title: "Contact Us", subItems: [], link: "/contact" },
];

const MegaSidebar = ({ isOpen, onClose }) => {
  const [activeItem, setActiveItem] = useState(null);
  const [wavePlayed, setWavePlayed] = useState(false);
  const navigate = useNavigate();
  const isMobile = window.innerWidth < 640;

  const getColumns = (items, numCols = 3) => {
    const actualCols = isMobile ? 1 : numCols;
    const cols = Array.from({ length: actualCols }, () => []);
    items.forEach((item, idx) => cols[idx % actualCols].push(item));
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
      "Benefits for Members": "/benefitsmembers",
      "Pricing & Plans": "/pricing",
      Premium: "/primium",
      "Company Overview": "/companyoverview",
      Sustainability: "/sustainability",
      "Corporate Governance": "/corporategovernance",
      "Contact Us": "/contact",
      "Buy Properties": "/buyresidential",
      "Rent Properties": "/rentproperties",
      "Buy Commercial Properties": "/commercial",
      "Sell Properties": "/sellproperties",
      "Luxury Apartments": "/luxuryproperties",
      Housekeeping: "/housekeeping",
      InteriorDesign: "/interiordesign",
    };
    if (routes[subItem]) {
      navigate(routes[subItem]);
      window.scrollTo({ top: 0, behavior: "smooth" });
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen && !wavePlayed) {
      setWavePlayed(true);
    }
  }, [isOpen, wavePlayed]);

  return (
    <>
      {/* White semicircle wave animation */}
      <AnimatePresence>
        {isOpen && !wavePlayed && (
          <motion.div
            className="fixed top-0 right-0 z-999 rounded-b-full bg-white"
            initial={{ scale: 0, opacity: 0.6, x: "50%", y: "-50%" }}
            animate={{ scale: 10, opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{
              width: "100vmax",
              height: "100vmax",
              transformOrigin: "top right",
            }}
          />
        )}
      </AnimatePresence>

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
                "repeating-linear-gradient(45deg, rgba(0,0,0,0.08) 0, rgba(0,0,0,0.08) 2px, transparent 1px, transparent 8px)",
              backgroundSize: "10px 10px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-300">
              <h2 className="text-2xl font-normal text-gray-800 tracking-tighter">
                {activeItem && isMobile && menuData.find(i => i.title === activeItem)?.subItems.length > 0
                  ? activeItem
                  : "Spaceswala"}
              </h2>
              <button
                onClick={() =>
                  activeItem && isMobile
                    ? setActiveItem(null)
                    : handleFullScreenClick()
                }
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-white"
              >
                {activeItem && isMobile &&
                menuData.find(i => i.title === activeItem)?.subItems.length > 0 ? (
                  <ArrowLeft size={20} className="text-gray-800" />
                ) : (
                  <X size={20} className="text-gray-800" />
                )}
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 flex flex-col w-full overflow-y-auto px-4 sm:px-6 py-6 pb-24">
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
                  item.title === "Contact Us";

                if (
                  isMobile &&
                  activeItem &&
                  item.title !== activeItem &&
                  menuData.find(i => i.title === activeItem)?.subItems.length > 0
                )
                  return null;

                return (
                  <div
                    key={item.title}
                    className="relative w-full mb-0 sm:mb-4"
                    onMouseEnter={() => !isMobile && setActiveItem(item.title)}
                    onMouseLeave={() => !isMobile && setActiveItem(null)}
                  >
                    <div
                      className={`flex items-center justify-between px-5 py-2 font-bold cursor-pointer rounded transition-all 
                        ${activeItem === item.title ? "bg-gray-200/50" : "hover:bg-gray-100"}`}
                      onClick={() => {
                        if (item.link) {
                          navigate(item.link);
                          onClose();
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        } else if (item.subItems.length > 0) {
                          setActiveItem(activeItem === item.title ? null : item.title);
                        }
                      }}
                    >
                      <span
                        className={`text-gray-800 tracking-wide text-base sm:text-lg ${
                          isUnbold ? "font-normal" : "font-extrabold"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    {/* Submenu */}
                    <AnimatePresence>
                      {activeItem === item.title &&
                        item.subItems.length > 0 && (
                          <motion.div
                            initial={
                              isMobile
                                ? { opacity: 0, height: 0 }
                                : { opacity: 0, x: -20 }
                            }
                            animate={
                              isMobile
                                ? { opacity: 1, height: "auto" }
                                : { opacity: 1, x: 0 }
                            }
                            exit={
                              isMobile
                                ? { opacity: 0, height: 0 }
                                : { opacity: 0, x: -20 }
                            }
                            transition={{ duration: 0.3 }}
                            className={`${
                              isMobile
                                ? "relative w-full overflow-hidden"
                                : "fixed top-0 left-0 h-full bg-white shadow-2xl z-40"
                            }`}
                            style={{
                              width: isMobile ? "100%" : "calc(100vw - 24rem)",
                            }}
                          >
                            <div
                              className={
                                isMobile
                                  ? "px-0 pb-4"
                                  : "px-6 py-6 sm:py-8 w-full h-full overflow-auto"
                              }
                            >
                              {!isMobile && item.title !== "Navigate your next" && (
                                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                                  {item.title}
                                </h2>
                              )}

                              {/* Special Layout for "Navigate your next" */}
                              {item.title === "Navigate your next" ? (
                                <div className="grid grid-cols-4 grid-rows-2 gap-0 w-full h-full overflow-hidden">
                                  {/* Top full-width image */}
                                  <div
                                    onClick={() => handleRedirect("Buy Properties")}
                                    className="relative col-span-4 row-span-1 cursor-pointer overflow-hidden group"
                                  >
                                    <img
                                      src={buyProperties}
                                      alt="Buy Properties"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all"></div>
                                    <p className="absolute bottom-6 left-8 text-white text-2xl font-semibold">
                                      Buy Properties
                                    </p>
                                  </div>

                                  {/* 4 equal bottom images */}
                                  {[
                                    { name: "Rent Properties", img: rentProperties },
                                    { name: "Buy Commercial Properties", img: commercialProperties },
                                    { name: "Sell Properties", img: sellProperties },
                                    { name: "Luxury Apartments", img: luxuryProperties },
                                  ].map((sub, idx) => (
                                    <div
                                      key={idx}
                                      onClick={() => handleRedirect(sub.name)}
                                      className="relative cursor-pointer overflow-hidden group"
                                    >
                                      <img
                                        src={sub.img}
                                        alt={sub.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                      />
                                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all"></div>
                                      <p className="absolute bottom-4 left-6 text-white text-lg font-semibold">
                                        {sub.name}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                getColumns(item.subItems).map((col, i) => (
                                  <div key={i} className="flex flex-col">
                                    {col.map((sub, j) => (
                                      <a
                                        key={j}
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          handleRedirect(sub);
                                        }}
                                        className="group py-3 px-4 text-gray-700 text-sm hover:text-blue-600 hover:bg-gray-50 rounded flex items-center justify-between transition-all"
                                      >
                                        {sub}
                                        <ArrowRight
                                          size={14}
                                          className="text-blue-500 group-hover:text-blue-600"
                                        />
                                      </a>
                                    ))}
                                  </div>
                                ))
                              )}
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="flex justify-between" >
              <button
                onClick={() => {
                  navigate("/enquiry");
                  onClose();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-40 px-4 py-2 bg-blue-500  text-white rounded-md text-sm font-semibold shadow-md hover:bg-blue-700 transition-all cursor-pointer duration-300 mt-4"
              >
                Enquire Now
              </button>
              {/* <button
                onClick={() => {
                  navigate("/contact");
                  onClose();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-40 px-5 py-3 bg-blue-600 text-white rounded-md text-sm font-semibold shadow-md hover:bg-blue-700 transition-all cursor-pointer duration-300 mt-4"
              >
                Contact Us
              </button> */}
              </div>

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
