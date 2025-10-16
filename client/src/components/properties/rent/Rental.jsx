// src/components/properties/rent/Rentals.jsx
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MapPin, Home, Bath, Maximize, Heart, ChevronDown } from "lucide-react";
import rentalsData from "./RentalData"; // your rental data file

// --- Small reusable detail icon ---
const DetailItem = ({ Icon, value }) => (
  <div className="flex items-center text-gray-600 text-sm font-medium gap-1">
    <Icon className="w-4 h-4 text-blue-500 flex-shrink-0" />
    <span className="truncate">{value}</span>
  </div>
);

const Rental = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Define property purposes
  const purposes = ["All", "Buy", "Rent", "Sell", "PG", "Plot", "Commercial"];

  const filteredRentals = useMemo(() => {
    return rentalsData.filter(
      (rental) =>
        (filter === "All" || rental.purpose === filter) &&
        rental.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [filter, searchTerm]);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Explore Available Rentals
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find the perfect rental property for your needs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {purposes.map((type) => (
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

        {/* Search Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 items-center">
          {/* Location */}
          <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 bg-white shadow-sm">
            <MapPin className="w-5 h-5 text-red-500 mr-2" />
            <input
              type="text"
              placeholder="Pune"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Property Type */}
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-4 pr-10 py-2 border border-gray-200 rounded-full shadow-sm bg-white text-gray-700 appearance-none"
            >
              {purposes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Budget */}
          <div className="relative">
            <select className="pl-4 pr-10 py-2 border border-gray-200 rounded-full shadow-sm bg-white text-gray-700 appearance-none">
              <option>Budget</option>
              <option>₹10k - ₹20k</option>
              <option>₹20k - ₹40k</option>
              <option>₹40k - ₹60k</option>
              <option>₹60k+</option>
            </select>
            <ChevronDown className="w-5 h-5 absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Search Button */}
          <button
            onClick={() => {}}
            className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors"
          >
            Search
          </button>
        </div>

        {/* Rental Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRentals.map((rental) => (
            <motion.div
              key={rental.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-indigo-100 transition-all cursor-pointer"
              onClick={() => navigate(`/rentals/${rental.id}`)}
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={rental.images[0]}
                  alt={rental.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md">
                  <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" />
                </div>
                {rental.tags?.includes("Featured") && (
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    Featured
                  </span>
                )}
              </div>

              {/* Rental Info */}
              <div className="p-6 space-y-2">
                <h3 className="text-lg font-bold text-gray-900 truncate">{rental.title}</h3>
                <p className="flex items-center gap-1 text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {rental.location}
                </p>

                <div className="flex flex-wrap gap-4 text-gray-700 text-sm mt-2">
                  <DetailItem Icon={Home} value={`${rental.details.bhk} BHK`} />
                  <DetailItem Icon={Bath} value={`${rental.details.baths} Baths`} />
                  <DetailItem Icon={Maximize} value={rental.details.area} />
                </div>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-xl font-bold text-gray-900">{rental.price}/month</span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                    {rental.purpose || "Rent"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredRentals.length === 0 && (
          <div className="text-center text-gray-500 mt-16">
            No rentals found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Rental;
