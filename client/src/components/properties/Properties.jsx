<<<<<<< HEAD
// client/src/components/properties/Properties.jsx
import React, { useState, useRef } from "react";
=======
import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { MapPin, Bed, Bath, Ruler, ArrowRight, Users } from "lucide-react";
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee
import { motion } from "framer-motion";
import { MapPin, Search, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

<<<<<<< HEAD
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
=======
// --- Small reusable detail icon ---
const DetailItem = ({ Icon, value }) => (
  <div className="flex items-center text-gray-600 text-xs font-light space-x-1">
    <Icon className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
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
  
  // Extract BHK from type field
  const bhkMatch = property.type?.match(/(\d+)\s*BHK/i);
  const bhkValue = bhkMatch ? bhkMatch[1] : null;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-indigo-100 transition-all cursor-pointer"
      onClick={() => navigate(`/buyresidential/${property._id}`)}
    >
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
        {property.propertystatus && (
          <div className="absolute top-3 left-3">
            <span className="bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
              {property.propertystatus}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 font-sans">
        <h2 className="text-base font-light text-gray-900 line-clamp-1 mb-1">
          {property.title}
        </h2>
        <p className="text-gray-500 flex items-center gap-1 text-sm font-light mb-3">
          <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
          <span className="truncate">{property.location}</span>
        </p>

        <div className="grid grid-cols-3 gap-y-2 border-t border-gray-100 pt-3 mt-2">
          {bhkValue && (
            <DetailItem Icon={Bed} value={`${bhkValue} BHK`} />
          )}
          {property.area && (
            <DetailItem Icon={Ruler} value={`${property.area} Sq Ft`} />
          )}
          {property.type && (
            <DetailItem Icon={Users} value={property.type} />
          )}
        </div>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/buyresidential/${property._id}`);
          }}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="mt-5 w-full bg-indigo-600 hover:bg-white hover:text-indigo-600 text-white py-2.5 rounded-lg font-light text-xs border-2 border-indigo-600 flex items-center justify-center gap-2 transition-all"
        >
          View Details <ArrowRight className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

PropertyCard.propTypes = {
  property: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    propertystatus: PropTypes.string,
    type: PropTypes.string,
    area: PropTypes.string,
  }).isRequired,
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
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/sell-property");
        const data = await response.json();
        if (data.success && data.data) {
          setProperties(data.data);
        }
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const filteredProperties = useMemo(() => properties, [properties]);
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee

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

<<<<<<< HEAD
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
=======
        {/* Properties Section */}
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extralight text-gray-900">
                  Explore Properties
                </h2>
                <p className="text-gray-600 mt-1 text-sm font-light">
                  {loading ? "Loading..." : `${filteredProperties.length} properties found`}
                </p>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-600">Loading properties...</p>
              </div>
            ) : filteredProperties.length > 0 ? (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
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
                className="text-center p-6 bg-white rounded-xl shadow-lg mt-6"
              >
                <h2 className="text-2xl sm:text-3xl font-light text-red-500 mb-2">
                  No Properties Found 😞
                </h2>
                <p className="text-gray-600 text-sm sm:text-base font-light">
                  Try checking back later.
                </p>
              </motion.div>
            )}
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee
          </div>
        </>
      )}
    </div>
  );
};

export default Properties;
