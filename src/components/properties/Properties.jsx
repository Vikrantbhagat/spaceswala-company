import React from "react";
import { MapPin, Bed, Bath, Ruler } from "lucide-react"; 
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import properties from "./PropertiesData"; // Import your data here

const PropertyCard = ({ property, index }) => {
  const navigate = useNavigate();

 
  const imageUrl = property.images[0]; 

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={() => navigate(`/property/${property.id}`)} 
      // Changed to a subtle shadow and cleaner border-radius for modern look
      className="bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:translate-y-[-4px] cursor-pointer"
    >
      <div className="relative w-full h-48"> 
        <img
          src={imageUrl} 
          alt={property.title}
          className="w-full h-full object-cover"
        />
        {/* Tags at the bottom of the image for better flow, matching some modern designs */}
        <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-between items-center bg-gradient-to-t from-black/60 to-transparent">
          {property.tags && (
            <div className="flex space-x-2">
              {property.tags.includes("Featured") && (
                <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  FEATURED
                </span>
              )}
              {property.tags.includes("For Sale") && (
                <span className="bg-fuchsia-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  FOR SALE
                </span>
              )}
            </div>
          )}
          <span className="text-white font-extrabold text-lg">
            {property.price}
          </span>
        </div>
      </div>

      <div className="p-4 pt-3">
        {/* Price moved to the bottom of the image for better hierarchy */}
        <h2 className="text-lg font-bold text-gray-800 truncate">{property.title}</h2>
        
        {/* Location with a clean pin icon */}
        <p className="text-gray-500 flex items-center gap-1 mt-1 text-sm">
          <MapPin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" /> 
          <span className="truncate">{property.location}</span>
        </p>
        
        {/* Small icon-based details block (Bed, Bath, Area) */}
        <div className="flex justify-start items-center space-x-4 mt-3 pt-3 border-t border-gray-100">
          {property.details.bhk && (
            <div className="flex items-center text-gray-600 text-xs">
              <Bed className="w-4 h-4 mr-1 text-blue-500" />
              <span>{property.details.bhk} Bed</span>
            </div>
          )}
          {property.details.baths && (
            <div className="flex items-center text-gray-600 text-xs">
              <Bath className="w-4 h-4 mr-1 text-blue-500" />
              <span>{property.details.baths} Bath</span>
            </div>
          )}
          {property.details.size && (
            <div className="flex items-center text-gray-600 text-xs">
              <Ruler className="w-4 h-4 mr-1 text-blue-500" />
              <span>{property.details.size}</span>
            </div>
          )}
        </div>

        {/* View Details Button (now cleaner) */}
        <button
          onClick={(e) => {
            e.stopPropagation(); 
            navigate(`/property/${property.id}`);
          }}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};


const Properties = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
        Explore Luxury Spaces ✨
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Properties;