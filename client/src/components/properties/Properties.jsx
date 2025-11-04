import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { MapPin, Bed, Ruler, ArrowRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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

// --- Property Card ---
const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const defaultImageUrl =
    "https://placehold.co/600x400/1e40af/ffffff?text=Property+Image";
  const imageUrl = property?.images?.[0] || defaultImageUrl;

  // Extract BHK from type field
  const bhkMatch = property?.type?.match(/(\d+)\s*BHK/i);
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
          alt={property?.title || "Property Image"}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImageUrl;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {property?.propertystatus && (
          <div className="absolute top-3 left-3">
            <span className="bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
              {property.propertystatus}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 font-sans">
        <h2 className="text-base font-light text-gray-900 line-clamp-1 mb-1">
          {property?.title}
        </h2>
        <p className="text-gray-500 flex items-center gap-1 text-sm font-light mb-3">
          <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
          <span className="truncate">{property?.location}</span>
        </p>

        <div className="grid grid-cols-3 gap-y-2 border-t border-gray-100 pt-3 mt-2">
          {bhkValue && <DetailItem Icon={Bed} value={`${bhkValue} BHK`} />}
          {property?.area && (
            <DetailItem Icon={Ruler} value={`${property.area} Sq Ft`} />
          )}
          {property?.type && (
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

  return (
    <>
      {/* ✅ SEO + Meta tags */}
      <Helmet>
        <title>Explore Properties | SpaceswalaS</title>
        <meta
          name="description"
          content="Browse verified properties across top cities. Buy, sell, or rent with SpaceswalaS — India’s trusted real estate platform."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="SpaceswalaS" />
        <meta
          property="og:title"
          content="Explore Properties | SpaceswalaS"
        />
        <meta
          property="og:description"
          content="Find premium properties for sale and rent in Pune, Mumbai, and more — only on SpaceswalaS."
        />
        <meta property="og:url" content="https://usystem.solutions/properties" />
        <meta
          property="og:image"
          content="https://usystem.solutions/images/properties-thumbnail.png"
        />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Explore Properties | SpaceswalaS"
        />
        <meta
          name="twitter:description"
          content="Discover verified homes, flats, and plots for sale or rent on SpaceswalaS."
        />
        <meta
          name="twitter:image"
          content="https://usystem.solutions/images/properties-thumbnail.png"
        />
        <link rel="canonical" href="https://usystem.solutions/properties" />
      </Helmet>

      {/* --- Page Content --- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-sans"
      >
        {/* Hero Section */}
        <section className="relative w-full min-h-[400px] flex flex-col items-center justify-center overflow-hidden bg-indigo-900">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
            }}
          />

          <div className="z-10 text-center text-white px-6">
            <motion.h1
              className="text-5xl sm:text-6xl font-extralight mb-3 flex justify-center flex-wrap gap-2"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                },
              }}
            >
              {["Find", "Your", "Dream", "Property"].map((word, index) => (
                <motion.span
                  key={index}
                  className={word === "Dream" ? "text-blue-300 font-normal" : ""}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { type: "spring", stiffness: 120 },
                    },
                  }}
                  whileHover={{ scale: 1.1, color: "#93c5fd" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              className="text-gray-200 text-base font-light mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Explore top properties across cities and property types.
            </motion.p>
          </div>
        </section>

        {/* Properties Section */}
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extralight text-gray-900">
                  Explore Properties
                </h2>
                <p className="text-gray-600 mt-1 text-sm font-light">
                  {loading
                    ? "Loading..."
                    : `${filteredProperties.length} properties found`}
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
                  <PropertyCard key={property._id} property={property} />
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
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Properties;
