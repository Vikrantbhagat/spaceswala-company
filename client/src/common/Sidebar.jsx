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

            {/* Menu Content */}
            <div className="flex-1 flex flex-col w-full overflow-auto px-4 sm:px-6 py-6 pb-24">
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
                if (isMobile && activeItem && activeItem !== item.title)
                  return null;

                const isUnbold =
                  item.title === "Services" ||
                  item.title === "Properties" ||
                  item.title === "About";

                return (
                  <div
                    key={item.title}
                    className="relative w-full mb-4"
                    onMouseEnter={() => !isMobile && setActiveItem(item.title)}
                    onMouseLeave={() => !isMobile && setActiveItem(null)}
                  >
                    {/* Main Menu Item */}
                    {!activeItem || !isMobile ? (
                      <div
                        className="flex items-center justify-between px-5 py-4 cursor-pointer rounded hover:bg-gray-100 transition-all"
                        onClick={() => {
                          if (item.link) {
                            navigate(item.link);
                            onClose();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          } else if (isMobile) {
                            setActiveItem(item.title);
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
                        <ArrowRight
                          size={18}
                          className="text-blue-500 hover:text-blue-600 transition-colors"
                        />
                      </div>
                    ) : null}

                    {/* Submenu */}
                    <AnimatePresence>
                      {activeItem === item.title &&
                        item.subItems &&
                        item.subItems.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.25 }}
                            className={`${
                              isMobile
                                ? "relative w-full h-full bg-white overflow-y-auto"
                                : "fixed top-0 left-0 h-full bg-white shadow-2xl z-40"
                            }`}
                            style={{
                              width: isMobile ? "100%" : "calc(100vw - 24rem)",
                            }}
                          >
                            <div className="px-6 py-6 sm:py-8 w-full h-full overflow-auto">
                              {isMobile && (
                                <button
                                  onClick={() => setActiveItem(null)}
                                  className="flex items-center text-blue-600 mb-4"
                                >
                                  <ArrowLeft size={18} className="mr-2" />
                                  Back
                                </button>
                              )}
                              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                                {item.title}
                              </h2>

                              <div
                                className={`${
                                  isMobile
                                    ? "flex flex-col space-y-2"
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
    onClose(); // ✅ closes sidebar after navigation (good UX)
    window.scrollTo({ top: 0, behavior: "smooth" });
  }}
  className="mx-auto w-[160px] px-5 py-3 bg-blue-600 text-white rounded-md text-sm font-semibold shadow-md hover:bg-blue-700 transition-all duration-300"
>
  Enquire Now
</button>

              {/* Modal Form */}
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
