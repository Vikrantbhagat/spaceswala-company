import React, { useState, useMemo, useCallback } from "react";
import {
  MapPin,
  Bed,
  Bath,
  Ruler,
  Search,
  ArrowRight,
  X,
  Users,
  ChevronDown,
  Layers3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import propertiesData from "./PropertiesData";

// --- Utility Function for Price Formatting ---
const formatPrice = (price) => {
  const numPrice = parseFloat(price.replace(/[^0-9.]/g, ""));
  if (!isNaN(numPrice)) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(numPrice);
  }
  return price;
};

// --- Reusable Detail Item Component ---
const DetailItem = ({ Icon, value }) => (
  <div className="flex items-center text-gray-600 text-xs font-medium space-x-1">
    <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-500 flex-shrink-0" />
    <span className="truncate">{value}</span>
  </div>
);

// --- Animation Variants for PropertyCard ---
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// --- PropertyCard Component ---
const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const defaultImageUrl =
    "https://placehold.co/600x400/1e40af/ffffff?text=Property+Image";
  const imageUrl = property.images?.[0] || defaultImageUrl;

  return (
    <motion.div
      variants={cardVariants}
      className="group bg-white rounded-xl border border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-indigo-200/50 hover:translate-y-[-6px] cursor-pointer relative"
      onClick={() => navigate(`/property/${property.id}`)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Image Container */}
      <div className="relative w-full h-48 sm:h-52 overflow-hidden">
        <motion.img
          src={imageUrl}
          alt={property.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImageUrl;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Tags and Price Overlay */}
        <div className="absolute top-0 left-0 right-0 p-3 flex justify-between items-start">
          <div className="flex space-x-2">
            {property.tags?.includes("Featured") && (
              <span className="bg-indigo-600 text-white text-xs font-bold tracking-wider px-2 py-1 rounded-full shadow-md">
                FEATURED
              </span>
            )}
            {property.tags?.includes("For Sale") && (
              <span className="bg-fuchsia-600 text-white text-xs font-bold tracking-wider px-2 py-1 rounded-full shadow-md">
                FOR SALE
              </span>
            )}
            {property.tags?.includes("For Rent") && (
              <span className="bg-green-600 text-white text-xs font-bold tracking-wider px-2 py-1 rounded-full shadow-md">
                FOR RENT
              </span>
            )}
          </div>

          <span className="text-white font-extrabold text-xl sm:text-2xl drop-shadow-lg bg-black/40 px-3 py-1 rounded-lg">
            {formatPrice(property.price)}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 truncate mb-1">
          {property.title}
        </h2>
        <p className="text-gray-500 flex items-center gap-1 text-sm font-medium">
          <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
          <span className="truncate">{property.location}</span>
        </p>

        <div className="grid grid-cols-3 gap-y-3 mt-4 pt-4 border-t border-gray-100">
          {property.details?.bhk && (
            <DetailItem Icon={Bed} value={`${property.details.bhk} BHK`} />
          )}
          {property.details?.baths && (
            <DetailItem Icon={Bath} value={`${property.details.baths} Bath`} />
          )}
          {property.details?.sharedStatus ? (
            <DetailItem Icon={Users} value={property.details.sharedStatus} />
          ) : property.details?.size ? (
            <DetailItem Icon={Ruler} value={property.details.size} />
          ) : (
            <div></div>
          )}
        </div>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/property/${property.id}`);
          }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="mt-4 w-full bg-indigo-600 text-white py-2.5 rounded-lg font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 border-indigo-600 shadow-lg shadow-indigo-500/50 transition-all duration-300 ease-in-out hover:bg-white hover:text-indigo-600 hover:shadow-2xl hover:shadow-indigo-300/80"
        >
          View Property <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

// --- Container Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// --- Main Properties Component ---
const Properties = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("BUY");
  const [selectedCity, setSelectedCity] = useState("Pune");
  const navigate = useNavigate();

  const tabs = ["BUY", "RENT", "COMMERCIAL", "PG/CO-LIVING", "PLOTS"];

  const cityLocalities = {
    Pune: ["Ravet", "Baner", "Wakad", "Wagholi", "Punawale"],
    Mumbai: ["Andheri", "Bandra", "Juhu", "Powai", "Borivali"],
    Bangalore: [
      "Whitefield",
      "Indiranagar",
      "Koramangala",
      "HSR Layout",
      "Jayanagar",
    ],
    Delhi: ["Dwarka", "Saket", "Rohini", "Vasant Kunj", "Karol Bagh"],
  };

  const localities = cityLocalities[selectedCity];

  const backgroundMap = {
    BUY: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
    RENT: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
    COMMERCIAL:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
    "PG/CO-LIVING":
      "https://images.unsplash.com/photo-1555854871-d4c6e5c67cbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
    PLOTS:
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
  };

  const filteredProperties = useMemo(() => {
    let filtered = propertiesData;

    // Filter by purpose/tab
    if (activeTab !== "BUY") {
      if (activeTab === "PG/CO-LIVING") {
        filtered = filtered.filter(
          (property) => property.details.type === "PG / Co-living"
        );
      } else if (activeTab === "RENT") {
        filtered = filtered.filter((property) => property.purpose === "Rent");
      } else if (activeTab === "COMMERCIAL") {
        filtered = filtered.filter(
          (property) => property.details.type === "Commercial"
        );
      } else if (activeTab === "PLOTS") {
        filtered = filtered.filter(
          (property) => property.details.type === "Plot (Residential)"
        );
      }
    }

    // Filter by search term
    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (property) =>
          property.title.toLowerCase().includes(lowerCaseSearch) ||
          property.location.toLowerCase().includes(lowerCaseSearch) ||
          property.tags?.some((tag) =>
            tag.toLowerCase().includes(lowerCaseSearch)
          )
      );
    }

    return filtered;
  }, [searchTerm, activeTab]);

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  const handleSearch = useCallback(() => {
    if (searchTerm.trim()) {
      navigate(
        `/search?city=${selectedCity}&query=${encodeURIComponent(searchTerm)}`
      );
    }
  }, [navigate, searchTerm, selectedCity]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="font-inter"
    >
      {/* Hero Section */}
      <section className="relative w-full min-h-[650px] flex flex-col items-center justify-center overflow-hidden">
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

        {/* Hero Content */}
        <div className="z-10 w-full flex flex-col items-center px-4 md:px-8 lg:px-16">
          <motion.div
            className="text-center max-w-4xl"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight drop-shadow-xl">
              Discover Your{" "}
              <span className="text-blue-400">Perfect Property</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-200 font-medium mb-10">
              64,000+ verified listings. Top developers. A seamless search
              experience.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center bg-white rounded-full p-1 shadow-2xl z-20 gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <motion.div
            className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-6 flex flex-col z-20"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              {/* City Selector */}
              <div className="relative flex items-center w-full sm:w-1/4 min-w-[180px] px-4 py-3 border border-gray-200 rounded-xl bg-white hover:border-blue-400 transition-all">
                <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full text-base font-medium text-gray-800 bg-transparent outline-none appearance-none cursor-pointer"
                >
                  {Object.keys(cityLocalities).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              {/* Search Input */}
              <div className="relative flex-1 flex items-center px-4 py-3 border border-gray-200 rounded-xl bg-white focus-within:border-blue-400 transition-all">
                <Search className="w-5 h-5 text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder={`Search in ${selectedCity} for locality, project, or builder...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full text-base text-gray-700 bg-transparent outline-none placeholder-gray-500"
                />
                {searchTerm && (
                  <button
                    onClick={handleClearSearch}
                    className="p-1 rounded-full text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl px-8 py-3 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto"
              >
                Search
              </button>
            </div>

            {/* Popular Localities */}
            <div className="flex flex-wrap items-center mt-4 pt-4 border-t border-gray-100 gap-2">
              <Layers3 className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <span className="text-sm font-medium text-gray-600 mr-2">
                Popular Localities:
              </span>
              {localities.slice(0, 5).map((loc) => (
                <button
                  key={loc}
                  onClick={() => setSearchTerm(loc)}
                  className="px-4 py-2 text-xs font-medium rounded-full bg-blue-50 text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap"
                >
                  {loc}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Properties Section */}
      <div className="p-4 sm:p-6 md:p-10 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pt-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {activeTab === "BUY"
                  ? "All Properties"
                  : `${activeTab} Properties`}
              </h2>
              <p className="text-gray-600 mt-2">
                {filteredProperties.length} properties found
              </p>
            </div>

            {/* Exclusive New Projects Section */}
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <h3 className="text-xl font-bold text-gray-800">
                Exclusive New Projects
              </h3>
              <button className="text-blue-600 font-semibold flex items-center gap-1 hover:text-blue-800 transition-colors">
                View All Projects <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Property Grid */}
          {filteredProperties.length > 0 ? (
            <motion.div
              key="property-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
            >
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center p-8 sm:p-12 bg-white rounded-xl shadow-lg mt-10"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-red-500 mb-3">
                No Properties Found 😞
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                We couldn't find any properties matching your criteria. Try
                adjusting your filters or search terms.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Properties;
