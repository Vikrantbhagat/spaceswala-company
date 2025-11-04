import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Search, ChevronDown, Phone, Layers3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

import ServicessEdge from "./ServicessEdge";
import FeatureDevelopers from "./FeatureDevelopers";
import RecommendedSellers from "./Recommendedsellers";

import Image1 from "../../assets/servicess/Image_1.avif";
import Image2 from "../../assets/servicess/Image_2.avif";
import Image3 from "../../assets/servicess/Image_3.avif";

export default function PropertySearch() {
  const [activeTab, setActiveTab] = useState("BUY");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("Pune");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBuilder, setSelectedBuilder] = useState(null);
  const navigate = useNavigate();

  const tabs = ["BUY", "RENT", "COMMERCIAL", "PG/CO-LIVING"];

  const cityLocalities = {
    Pune: ["Ravet", "Baner", "Wakad", "Wagholi", "Punawale"],
    Mumbai: ["Andheri", "Bandra", "Juhu", "Powai", "Borivali"],
    Bangalore: ["Whitefield", "Indiranagar", "Koramangala", "HSR Layout", "Jayanagar"],
    Delhi: ["Dwarka", "Saket", "Rohini", "Vasant Kunj", "Karol Bagh"],
  };

  const localities = cityLocalities[selectedCity];

  const recommendations = [
    {
      price: "₹1.12 Cr - 1.64 Cr",
      name: "Sapphire Residences",
      developer: "Property One Developers",
      bhk: "2, 3 BHK Apartments",
      location: "Kharadi, Pune",
      image: Image1,
      phone: "+91 9876543210",
    },
    {
      price: "₹1.54 Cr - 3.14 Cr",
      name: "The Grand Utopia",
      developer: "Visionary Group",
      bhk: "3, 3.5, 4, 4.5 BHK Apartments",
      location: "Akurdi, Pune",
      image: Image2,
      phone: "+91 9123456780",
    },
    {
      price: "₹2.23 Cr - 4.07 Cr",
      name: "Skylight Towers",
      developer: "Luxurious Builders",
      bhk: "3, 4, 4.5 BHK Apartments",
      location: "Viman Nagar, Pune",
      image: Image3,
      phone: "+91 9988776655",
    },
  ];

  const backgroundMap = {
    BUY: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    RENT: "https://i.pinimg.com/1200x/03/49/33/0349339106685f7023fc1c28403e27d2.jpg",
    COMMERCIAL: "https://i.pinimg.com/736x/b3/11/99/b31199ee68ccf26ceee7c9893c686c58.jpg",
    "PG/CO-LIVING": "https://i.pinimg.com/736x/f6/4f/41/f64f414d6e78cb4c8d836e2e9d43f0ca.jpg",
    PLOTS: "https://i.pinimg.com/1200x/cf/7b/19/cf7b19b373101899db16f6ed6b82afd5.jpg",
  };

  const handleSearch = useCallback(() => {
    if (searchQuery.trim())
      navigate(`/search?city=${selectedCity}&query=${encodeURIComponent(searchQuery)}`);
    else if (selectedCity) navigate(`/search?city=${selectedCity}`);
  }, [navigate, searchQuery, selectedCity]);

  const openModal = (builder) => {
    setSelectedBuilder(builder);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBuilder(null);
    document.body.style.overflow = "unset";
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "BUY":
        navigate("/buyresidential");
        break;
      case "RENT":
        navigate("/rentproperties");
        break;
      case "COMMERCIAL":
        navigate("/commercial");
        break;
      case "PG/CO-LIVING":
        navigate("/pgcoliving");
        break;
      default:
        navigate("/");
        break;
    }
  };

  return (
    <div className="font-sans font-light tracking-wide leading-relaxed text-gray-900 w-full overflow-x-hidden">
      <Helmet>
        <title>{`${activeTab} Properties in ${selectedCity} | Spaceswala`}</title>
        <meta
          name="description"
          content={`Explore top ${activeTab.toLowerCase()} properties in ${selectedCity}. Verified listings with top developers on Spaceswala.`}
        />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative w-full min-h-[550px] sm:min-h-[650px] flex flex-col items-center justify-center overflow-hidden pt-20 sm:pt-0">
        {/* 👆 Added pt-20 for mobile top padding, sm:pt-0 removes it on larger screens */}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backgroundMap[activeTab]})`,
              filter: "brightness(0.5)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>

        <div className="z-10 w-full flex flex-col items-center px-4 md:px-8 lg:px-16">
          <motion.div
            className="text-center max-w-4xl"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-white mb-3 leading-snug">
              Discover Your <span className="text-purple-300">Perfect Property</span>
            </h1>
            <p className="text-sm sm:text-lg text-gray-200 mb-6">
              64,000+ verified listings. Top developers. A seamless search experience.
            </p>
          </motion.div>

          {/* Service Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-4 sm:mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/housekeeping")}
              className="bg-white text-indigo-700 font-medium px-2 py-2 rounded-full shadow-sm hover:bg-indigo-50 transition-all text-sm w-[150px] sm:w-[180px]"
            >
              🧹 Housekeeping
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/interiordesign")}
              className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white font-medium px-4 py-2 rounded-full shadow-sm hover:opacity-90 transition-all text-sm w-[150px] sm:w-[180px]"
            >
              🪑 Interior Design
            </motion.button>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center bg-white rounded-full p-1 shadow-2xl mt-6 gap-2 w-fit max-w-full overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`px-3 sm:px-5 py-2 text-xs sm:text-sm rounded-full font-medium transition-all ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-indigo-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <motion.div
            className="w-full max-w-5xl mt-4 bg-white rounded-2xl shadow-2xl p-4 flex flex-col z-20"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <div className="relative flex items-center w-full sm:w-1/4 px-3 py-2 border border-gray-200 rounded-xl bg-white">
                <MapPin className="w-5 h-5 text-indigo-600 mr-2" />
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSearchQuery("");
                  }}
                  className="w-full text-sm sm:text-base bg-transparent outline-none cursor-pointer"
                >
                  {Object.keys(cityLocalities).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              <div className="relative flex-1 flex items-center px-3 py-2 border border-gray-200 rounded-xl bg-white">
                <Search className="w-5 h-5 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder={`Search in ${selectedCity}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full text-sm sm:text-base bg-transparent outline-none"
                />
              </div>

              <button
                onClick={handleSearch}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm sm:text-base rounded-xl px-5 py-2 sm:py-3 shadow-md"
              >
                Search
              </button>
            </div>

            {/* Localities */}
            <div className="flex flex-wrap items-center mt-3 pt-3 border-t border-gray-100 gap-2 text-sm">
              <Layers3 className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600 hidden sm:inline">Popular:</span>
              {localities.map((loc) => (
                <button
                  key={loc}
                  onClick={() => navigate(`/search?city=${selectedCity}&query=${loc}`)}
                  className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs sm:text-sm"
                >
                  {loc}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* RECOMMENDATIONS */}
      <section className="w-full py-12 sm:py-16 bg-gray-50 px-4 sm:px-8 lg:px-16">
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl sm:text-3xl font-light text-indigo-800">
              Exclusive New Projects
            </h2>
            <button className="text-indigo-600 font-medium border border-indigo-600 px-4 py-1.5 rounded-full hover:bg-indigo-100 text-sm sm:text-base">
              View All Projects &gt;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="relative h-44 sm:h-52 md:h-56">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded">
                    {item.bhk.split(" ")[0]}
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-semibold text-indigo-800 truncate">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </p>
                  <p className="text-indigo-700 font-medium text-lg mt-3">
                    {item.price.split("-")[0].trim()}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    By {item.developer}
                  </p>
                  <button
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl py-2 transition"
                    onClick={() => openModal(item)}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {isModalOpen && selectedBuilder && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-sm sm:max-w-md p-6 relative"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-gray-500 text-2xl"
              >
                &times;
              </button>
              <h2 className="text-xl sm:text-2xl font-light text-indigo-700 mb-2">
                Connect with the Seller
              </h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                Get property details and a direct callback.
              </p>

              <div className="flex items-center gap-3 mb-6 p-3 bg-indigo-50 rounded-xl border border-indigo-200">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-600 flex items-center justify-center rounded-full text-white text-lg sm:text-xl font-medium">
                  {selectedBuilder.developer.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-base sm:text-lg text-gray-800">
                    {selectedBuilder.developer}
                  </p>
                  <p className="text-indigo-600 text-sm flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {selectedBuilder.phone}
                  </p>
                </div>
              </div>

              <form onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-b py-2 mb-4 text-sm sm:text-base focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="tel"
                  placeholder="+91 Your Phone Number"
                  className="w-full border-b py-2 mb-4 text-sm sm:text-base focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="email"
                  placeholder="Your Email (Optional)"
                  className="w-full border-b py-2 mb-5 text-sm sm:text-base focus:outline-none focus:border-indigo-500"
                />

                <label className="flex items-center gap-2 text-gray-700 mb-6 text-xs sm:text-sm">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-indigo-600 rounded border-gray-300"
                  />
                  I agree to be contacted
                </label>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl text-sm sm:text-base"
                >
                  Get Contact Details
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ADDITIONAL SECTIONS */}
      <ServicessEdge />
      <FeatureDevelopers />
      <RecommendedSellers />
    </div>
  );
}
