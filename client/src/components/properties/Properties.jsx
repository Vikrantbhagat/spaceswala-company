import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MapPin, Home, Bath, Maximize, Heart, Search } from "lucide-react";
import properties from "./PropertiesData";

const Properties = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProperties = properties.filter(
    (property) =>
      (filter === "All" || property.purpose === filter) &&
      property.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Discover Premium Properties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our curated list of luxurious properties for sale and rent.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {["All", "Buy", "Rent"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === type
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-10">
          <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by property name..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Property Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-indigo-100 transition-all cursor-pointer"
              onClick={() => navigate(`/property/${property.id}`)} // comment moved outside
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md">
                  <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" />
                </div>
                {property.tags?.includes("Featured") && (
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    Featured
                  </span>
                )}
              </div>

              {/* Property Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {property.title}
                </h3>
                <p className="text-sm text-gray-600 flex items-center gap-1 mb-3">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {property.location}
                </p>

                {/* Details */}
                <div className="flex flex-wrap gap-4 text-gray-700 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Home className="w-4 h-4 text-blue-500" />
                    {property.details.bhk} BHK
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4 text-blue-500" />
                    {property.details.baths} Baths
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4 text-blue-500" />
                    {property.details.size}
                  </div>
                </div>

                {/* Price & Tag */}
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">
                    {property.details.price}
                  </span>
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      property.purpose === "Buy"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {property.purpose}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center text-gray-500 mt-16">
            No properties found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
