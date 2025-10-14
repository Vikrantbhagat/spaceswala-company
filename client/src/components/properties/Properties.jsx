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

// --- Utility ---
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

// --- Small reusable detail icon ---
const DetailItem = ({ Icon, value }) => (
  <div className="flex items-center text-gray-600 text-xs font-medium space-x-1">
    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-500 flex-shrink-0" />
    <span className="truncate">{value}</span>
  </div>
);

// --- Animation variants ---
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

// --- Property Card ---
const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const defaultImageUrl =
    "https://placehold.co/600x400/1e40af/ffffff?text=Property+Image";
  const imageUrl = property.images?.[0] || defaultImageUrl;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-indigo-100 transition-all cursor-pointer"
      onClick={() => navigate(`/property/${property.id}`)}
    >
      {/* Image */}
      <div className="relative w-full h-52 sm:h-56 overflow-hidden">
        <img
          src={imageUrl}
          alt={property.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImageUrl;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Tag badge */}
        {property.tags?.length > 0 && (
          <div className="absolute top-3 left-3">
            <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {property.tags[0]}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 line-clamp-1 mb-1">
          {property.title}
        </h2>
        <p className="text-gray-500 flex items-center gap-1 text-sm mb-3">
          <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
          <span className="truncate">{property.location}</span>
        </p>

        {/* Details */}
        <div className="grid grid-cols-3 gap-y-2 border-t border-gray-100 pt-3">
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
          ) : null}
        </div>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/property/${property.id}`);
          }}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="mt-5 w-full bg-indigo-600 hover:bg-white hover:text-indigo-600 text-white py-2.5 rounded-lg font-bold text-sm border-2 border-indigo-600 flex items-center justify-center gap-2 transition-all"
        >
          View Details <ArrowRight className="w-4 h-4" />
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
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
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
    Bangalore: ["Whitefield", "Indiranagar", "Koramangala", "HSR Layout"],
    Delhi: ["Dwarka", "Saket", "Rohini", "Vasant Kunj"],
  };

  const localities = cityLocalities[selectedCity];

  const backgroundMap = {
    BUY: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    RENT: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?auto=format&fit=crop&w=1600&q=80",
    COMMERCIAL:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    "PG/CO-LIVING":
      "https://i.pinimg.com/736x/40/84/b1/4084b1eec0b2882dc9a2260f8b762577.jpg",
    PLOTS:
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1600&q=80",
  };

  const filteredProperties = useMemo(() => {
    let filtered = propertiesData;

    if (activeTab !== "BUY") {
      if (activeTab === "PG/CO-LIVING") {
        filtered = filtered.filter(
          (p) => p.details.type === "PG / Co-living"
        );
      } else if (activeTab === "RENT") {
        filtered = filtered.filter((p) => p.purpose === "Rent");
      } else if (activeTab === "COMMERCIAL") {
        filtered = filtered.filter((p) => p.details.type === "Commercial");
      } else if (activeTab === "PLOTS") {
        filtered = filtered.filter((p) => p.details.type === "Plot (Residential)");
      }
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.location.toLowerCase().includes(lower) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(lower))
      );
    }

    return filtered;
  }, [searchTerm, activeTab]);

  const handleSearch = useCallback(() => {
    if (searchTerm.trim()) {
      navigate(`/search?city=${selectedCity}&query=${encodeURIComponent(searchTerm)}`);
    }
  }, [navigate, searchTerm, selectedCity]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-inter">
      {/* Hero Section */}
      <section className="relative w-full min-h-[650px] flex flex-col items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundMap[activeTab]})`, filter: "brightness(0.5)" }}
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
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4">
              Discover Your <span className="text-blue-400">Perfect Property</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-200 font-medium mb-10">
              64,000+ verified listings. Top developers. A seamless search experience.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center bg-white rounded-full p-1 shadow-2xl z-20 gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold rounded-full ${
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
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <div className="relative flex items-center w-full sm:w-1/4 min-w-[180px] px-4 py-3 border border-gray-200 rounded-xl bg-white hover:border-blue-400">
                <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full text-base font-medium text-gray-800 bg-transparent outline-none cursor-pointer"
                >
                  {Object.keys(cityLocalities).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              <div className="relative flex-1 flex items-center px-4 py-3 border border-gray-200 rounded-xl bg-white focus-within:border-blue-400">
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
                  <button onClick={() => setSearchTerm("")} className="p-1 rounded-full text-gray-500 hover:text-red-500">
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
              <Layers3 className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-600">Popular Localities:</span>
              {localities.slice(0, 5).map((loc) => (
                <button
                  key={loc}
                  onClick={() => setSearchTerm(loc)}
                  className="px-4 py-2 text-xs font-medium rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100"
                >
                  {loc}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Properties Section */}
      <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pt-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {activeTab === "BUY" ? "All Properties" : `${activeTab} Properties`}
              </h2>
              <p className="text-gray-600 mt-2">{filteredProperties.length} properties found</p>
            </div>
          </div>

          {filteredProperties.length > 0 ? (
            <motion.div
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
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center p-10 bg-white rounded-xl shadow-lg mt-10"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-red-500 mb-3">
                No Properties Found 😞
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                We couldn't find any properties matching your criteria.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Properties;
