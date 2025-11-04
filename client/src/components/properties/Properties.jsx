// client/src/components/properties/Properties.jsx
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import propertiesData from "./PropertiesData";

const Properties = () => {
  const [showExplore, setShowExplore] = useState(false);
  const [search, setSearch] = useState("");
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const filteredProperties = propertiesData.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
  );

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount =
        direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {!showExplore ? (
        <section className="w-full min-h-[90vh] flex flex-col items-center justify-center text-center bg-[url('https://images.unsplash.com/photo-1505691723518-36a5ac3be353')] bg-cover bg-center text-white relative">
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10">
            <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
            <p className="text-lg mb-8">
              Discover luxury homes and modern spaces in top locations.
            </p>

            {/* ✅ Navigation Buttons */}
            <div className="flex justify-center gap-4">
              <button
                className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-full shadow-lg transition-all"
                onClick={() => navigate("/buyresidential")} 
              >
                Buy
              </button>

              <button
                className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-full shadow-lg transition-all"
                onClick={() => navigate("/rentproperties")} // ✅ Correct path
              >
                Rent
              </button>

              <button
                className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-full shadow-lg transition-all"
                onClick={() => navigate("/sellproperties")} 
              >
                Sell
              </button>
            </div>

            <motion.div
              className="mt-12 cursor-pointer inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowExplore(true)}
            >
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
                alt="Explore"
                className="rounded-2xl shadow-xl w-[320px] h-[200px] object-cover border-4 border-white"
              />
              <p className="text-xl mt-3 font-semibold">Explore Properties</p>
            </motion.div>
          </div>
        </section>
      ) : (
        <>
          <div className="w-full max-w-7xl mx-auto text-center mt-16 relative px-10">
            <button
              onClick={() => setShowExplore(false)}
              className="absolute left-4 top-2 flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition-all"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>

            <div className="pt-8"></div>

            <h2 className="text-3xl font-bold mb-10 text-gray-800">
              Explore Our Exclusive Properties
            </h2>

            {/* Search Bar */}
            <div className="flex justify-center items-center mb-10 mt-4">
              <div className="flex items-center bg-gray-100 rounded-full shadow-md px-4 py-2 w-full max-w-md">
                <Search className="text-gray-500 w-5 h-5 mr-2" />
                <input
                  type="text"
                  placeholder="Search properties or locations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent w-full outline-none text-gray-700"
                />
              </div>
            </div>

            <button
              onClick={() => scroll("left")}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-gray-100 z-10"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-gray-100 z-10"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>

            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-6 pb-8 pt-4 scroll-smooth scrollbar-hide"
            >
              {filteredProperties.map((property) => (
                <motion.div
                  key={property.id}
                  onClick={() => navigate(`/property/${property.id}`)}
                  className="min-w-[300px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    src={property.images?.[0]}
                    alt={property.title}
                    className="w-full h-56 object-cover rounded-t-2xl"
                  />
                  <div className="p-4 text-left">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 text-sm mt-1">
                      <MapPin size={16} className="mr-1 text-teal-500" />
                      {property.location}
                    </div>
                    <p className="text-teal-600 font-semibold mt-2">
                      ₹{property.price}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Properties;
