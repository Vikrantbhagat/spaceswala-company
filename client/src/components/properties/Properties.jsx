
import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { MapPin, ArrowRight, Users, SlidersHorizontal, Search, Filter, Grid, List, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ComponentWrapper from "../ComponentWrapper";
import axios from "axios";

// --- Small reusable detail icon ---
const DetailItem = ({ Icon, value }) => (
  <div className="flex items-center text-gray-600 text-xs font-light space-x-1">
    <Icon className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
    <span className="truncate">{value}</span>
  </div>
);

DetailItem.propTypes = {
  Icon: PropTypes.elementType.isRequired,
  value: PropTypes.string.isRequired,
};

// --- Animation variants ---
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

// --- Filter Sidebar ---
const FilterSidebar = ({ filters, setFilters }) => {
  const handleChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? "" : value,
    }));
  };

  const clearAll = () => {
    setFilters({
      bhk: "",
      furnishing: "",
      propertyType: "",
      parking: "",
      facing: "",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full lg:w-72 bg-white p-6 rounded-2xl shadow-md h-fit sticky top-6 border border-gray-100"
    >
      <div className="flex justify-between items-center mb-6 border-b pb-3">
        <h3 className="text-xl text-blue-900 flex items-center gap-2 font-medium">
          <SlidersHorizontal size={20} /> Filters
        </h3>
        <button
          onClick={clearAll}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Clear All
        </button>
      </div>

      {/* BHK */}
      <div className="mb-6">
        <p className="text-gray-700 mb-3 font-medium">Property Type (BHK)</p>
        <div className="flex flex-wrap gap-2">
          {["1", "2", "3", "4"].map((num) => (
            <button
              key={num}
              onClick={() => handleChange("bhk", num)}
              className={`px-4 py-2 text-sm rounded-full border font-light transition ${
                filters.bhk === num
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white border-gray-300 hover:border-indigo-500 hover:text-indigo-600"
              }`}
            >
              {num} BHK
            </button>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="mb-6">
        <p className="text-gray-700 mb-3 font-medium">Furnishing Status</p>
        {["Fully Furnished", "Semi-Furnished", "Unfurnished"].map((f) => (
          <div key={f} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={filters.furnishing === f}
              onChange={() => handleChange("furnishing", f)}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
            <label className="ml-3 text-gray-800 text-sm">{f}</label>
          </div>
        ))}
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <p className="text-gray-700 mb-3 font-medium">Property Type</p>
        {["Apartment", "Flat", "Villa", "Studio"].map((t) => (
          <div key={t} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={filters.propertyType === t}
              onChange={() => handleChange("propertyType", t)}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
            <label className="ml-3 text-gray-800 text-sm">{t}</label>
          </div>
        ))}
      </div>

      {/* Parking */}
      <div className="mb-6">
        <p className="text-gray-700 mb-3 font-medium">Parking Availability</p>
        {["Yes", "No"].map((p) => (
          <div key={p} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={filters.parking === p}
              onChange={() => handleChange("parking", p)}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
            <label className="ml-3 text-gray-800 text-sm">{p}</label>
          </div>
        ))}
      </div>

      {/* Facing */}
      <div>
        <p className="text-gray-700 mb-3 font-medium">Facing Direction</p>
        {["East", "West", "North", "South"].map((d) => (
          <div key={d} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={filters.facing === d}
              onChange={() => handleChange("facing", d)}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
            <label className="ml-3 text-gray-800 text-sm">{d}</label>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Enhanced Property Card ---
const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const defaultImageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80";
  const imageUrl = property?.images?.[0] || defaultImageUrl;
  
  const formatPrice = (price) => {
    if (!price) return "Price on Request";
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
    return `₹${price.toLocaleString()}`;
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden cursor-pointer transition-all duration-500 backdrop-blur-sm"
      onClick={() => navigate(`/buyresidential/${property._id}?from=properties`)}
    >
      {/* Enhanced Image Container */}
      <div className="relative h-40 overflow-hidden">
        <motion.img
          src={imageUrl}
          alt={property?.title || "Property"}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImageUrl;
          }}
          className="w-full h-full object-cover transition-transform duration-700"
          whileHover={{ scale: 1.1 }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Status Badge */}
        {(property?.status || property?.propertystatus) && (
          <motion.div 
            className="absolute top-3 left-3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg backdrop-blur-sm">
              ✨ {property.status || property.propertystatus}
            </div>
          </motion.div>
        )}
      </div>

      {/* Enhanced Title Section */}
      <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-semibold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors flex-1 mr-2">
            {property?.title || "Property Title"}
          </h3>
          <div className="text-lg font-bold text-indigo-600">
            {formatPrice(property?.price)}
          </div>
        </div>
      </div>

      {/* Enhanced Content */}
      <div className="p-4">
        {/* Location with enhanced styling */}
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <div className="p-1.5 bg-indigo-50 rounded-lg mr-2">
            <MapPin className="w-3.5 h-3.5 text-indigo-600" />
          </div>
          <span className="font-medium text-xs">{property?.location || "Location"}</span>
        </div>

        {/* Owner and Type in enhanced layout */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center text-gray-600 text-sm">
            <div className="p-1.5 bg-green-50 rounded-lg mr-2">
              <Users className="w-3.5 h-3.5 text-green-600" />
            </div>
            <span className="truncate text-xs">{property?.owner || "Owner"}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <div className="p-1.5 bg-orange-50 rounded-lg mr-2">
              <Home className="w-3.5 h-3.5 text-orange-600" />
            </div>
            <span className="truncate text-xs">{property?.type || "Type"}</span>
          </div>
        </div>

        {/* Enhanced CTA Button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/buyresidential/${property._id}?from=properties`);
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Explore Property
          <motion.div
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </div>
    </motion.div>
  );
};

// --- Main Properties Page ---
const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    bhk: "",
    furnishing: "",
    propertyType: "",
    parking: "",
    facing: "",
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("BUY");
  const navigate = useNavigate();

  const fetchProperties = async (tab = "BUY") => {
    setLoading(true);
    try {
      let apiUrl;
      if (tab === "RENT") {
        apiUrl = "http://localhost:5000/api/properties";
      } else {
        apiUrl = "http://localhost:5000/api/sell-property";
      }
      const res = await axios.get(apiUrl);
      setProperties(res.data.data || res.data || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(activeTab);
  }, [activeTab]);

  const finalFiltered = useMemo(() => {
    return properties.filter((p) => {
      const matchesBhk = !filters.bhk || p.type?.includes(filters.bhk);
      const matchesFurnishing =
        !filters.furnishing || p.furnishing === filters.furnishing;
      const matchesType =
        !filters.propertyType || p.propertyType === filters.propertyType;
      const matchesParking = !filters.parking || p.parking === filters.parking;
      const matchesFacing = !filters.facing || p.facing === filters.facing;

      return (
        matchesBhk &&
        matchesFurnishing &&
        matchesType &&
        matchesParking &&
        matchesFacing
      );
    });
  }, [filters, properties]);

  const tabs = ["BUY", "RENT", "SELL"];

  const handleTabClick = (tab) => {
    if (tab === "BUY" || tab === "RENT") {
      setActiveTab(tab);
      // Clear filters when switching tabs
      setFilters({
        bhk: "",
        furnishing: "",
        propertyType: "",
        parking: "",
        facing: "",
      });
    } else if (tab === "SELL") {
      navigate("/sellproperties");
    }
  };

  return (
    <ComponentWrapper route="properties">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {/* Enhanced Hero Section */}
        <section className="relative w-full min-h-[500px] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          <motion.div 
            className="z-10 text-center text-white px-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-7xl font-light mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Discover Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">Perfect</span> Home
            </motion.h1>
            <motion.p 
              className="text-gray-200 text-lg font-light mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Explore premium properties across prime locations with advanced search and verified listings.
            </motion.p>
            
            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <div className="flex bg-white/10 backdrop-blur-md rounded-2xl p-2 shadow-2xl border border-white/20">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab}
                    onClick={() => handleTabClick(tab)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-white text-indigo-700 shadow-lg"
                        : "text-white hover:bg-white/20"
                    }`}
                  >
                    {tab}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Enhanced Filters Section */}
        <div className="bg-white shadow-lg border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="flex flex-wrap justify-center items-center gap-12">
              {/* BHK Filter */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-gray-800 mb-4 tracking-wide">
                  BHK Configuration
                </label>
                <select
                  value={filters.bhk}
                  onChange={(e) => setFilters({...filters, bhk: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-300 hover:border-indigo-400 hover:shadow-md transform hover:scale-105 min-w-[160px]"
                >
                  <option value="">Any BHK</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                </select>
              </div>

              {/* Furnishing Filter */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-gray-800 mb-4 tracking-wide">
                  Furnishing Status
                </label>
                <select
                  value={filters.furnishing}
                  onChange={(e) => setFilters({...filters, furnishing: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-300 hover:border-indigo-400 hover:shadow-md transform hover:scale-105 min-w-[160px]"
                >
                  <option value="">Any Furnishing</option>
                  <option value="Furnished">Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
                </div>

              {/* Property Type Filter */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-gray-800 mb-4 tracking-wide">
                  Property Type
                </label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters({...filters, propertyType: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-300 hover:border-indigo-400 hover:shadow-md transform hover:scale-105 min-w-[160px]"
                >
                  <option value="">Any Type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="House">House</option>
                  <option value="Plot">Plot</option>
                </select>
              </div>

              {/* Parking Filter */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-gray-800 mb-4 tracking-wide">
                  Parking Space
                </label>
                <select
                  value={filters.parking}
                  onChange={(e) => setFilters({...filters, parking: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-300 hover:border-indigo-400 hover:shadow-md transform hover:scale-105 min-w-[160px]"
                >
                  <option value="">Any Parking</option>
                  <option value="Available">Available</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>

              {/* Facing Filter */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-gray-800 mb-4 tracking-wide">
                  Facing Direction
                </label>
                <select
                  value={filters.facing}
                  onChange={(e) => setFilters({...filters, facing: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-300 hover:border-indigo-400 hover:shadow-md transform hover:scale-105 min-w-[160px]"
                >
                  <option value="">Any Direction</option>
                  <option value="East">East</option>
                  <option value="West">West</option>
                  <option value="North">North</option>
                  <option value="South">South</option>
                </select>
              </div>

              {/* Clear Filters Button */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-semibold text-transparent mb-4 tracking-wide">Actions</label>
                <button
                  onClick={() => setFilters({bhk: "", furnishing: "", propertyType: "", parking: "", facing: ""})}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-semibold hover:from-blue-600 hover:to-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 min-w-[140px]"
                >
                  Clear All
                </button>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(filters.bhk || filters.furnishing || filters.propertyType || filters.parking || filters.facing) && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700 mr-2">Active filters:</span>
                  {filters.bhk && (
                    <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-800 border border-indigo-200 shadow-sm transition-all duration-200 hover:shadow-md">
                      {filters.bhk}
                      <button
                        onClick={() => setFilters({...filters, bhk: ""})}
                        className="ml-3 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.furnishing && (
                    <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200 shadow-sm transition-all duration-200 hover:shadow-md">
                      {filters.furnishing}
                      <button
                        onClick={() => setFilters({...filters, furnishing: ""})}
                        className="ml-3 text-green-600 hover:text-green-800 hover:bg-green-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.propertyType && (
                    <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 border border-blue-200 shadow-sm transition-all duration-200 hover:shadow-md">
                      {filters.propertyType}
                      <button
                        onClick={() => setFilters({...filters, propertyType: ""})}
                        className="ml-3 text-blue-600 hover:text-blue-800 hover:bg-blue-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.parking && (
                    <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-800 border border-yellow-200 shadow-sm transition-all duration-200 hover:shadow-md">
                      Parking: {filters.parking}
                      <button
                        onClick={() => setFilters({...filters, parking: ""})}
                        className="ml-3 text-yellow-600 hover:text-yellow-800 hover:bg-yellow-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.facing && (
                    <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-purple-50 to-purple-100 text-purple-800 border border-purple-200 shadow-sm transition-all duration-200 hover:shadow-md">
                      Facing: {filters.facing}
                      <button
                        onClick={() => setFilters({...filters, facing: ""})}
                        className="ml-3 text-purple-600 hover:text-purple-800 hover:bg-purple-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors duration-200"
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Properties Section */}
        <div className="p-6 md:px-10 md:pt-6 md:pb-10 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extralight text-gray-900">
                    Explore Properties
                  </h2>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-600">Loading properties...</p>
              </div>
            ) : finalFiltered.length > 0 ? (
              <motion.div
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {finalFiltered.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20 text-gray-600">
                No properties found matching your filters.
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </ComponentWrapper>
  );
};

export default Properties;




































