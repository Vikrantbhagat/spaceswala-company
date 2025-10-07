import React, { useState, useMemo } from "react";
import { MapPin, Bed, Bath, Ruler, Search, ArrowRight, X, Users } from "lucide-react"; 
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
// The missing data file is now assumed to be available
import propertiesData from "./PropertiesData"; 

// --- Utility Function for Price Formatting (Updated for INR) ---
const formatPrice = (price) => {
    const numPrice = parseFloat(price.replace(/[^0-9.]/g, ''));
    if (!isNaN(numPrice)) {
        // Using 'en-IN' locale for Indian Rupees (INR) format (₹ symbol and L/Cr grouping)
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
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
    // Initial state: slightly shrunk, pushed down, and transparent
    hidden: { 
        opacity: 0, 
        y: 50, 
        scale: 0.95 
    },
    // Animated state: full opacity, original position, slight scale-up effect
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1] // Custom smooth easing
        }
    },
};

// --- PropertyCard Component (Responsive & Animated) ---
const PropertyCard = ({ property }) => {
    const navigate = useNavigate();
    const defaultImageUrl = "https://placehold.co/600x400/1e40af/ffffff?text=Property+Image"; 
    const imageUrl = property.images?.[0] || defaultImageUrl;

    return (
        <motion.div
            variants={cardVariants} // Use the variants defined outside
            // Removed initial and animate props here, they are driven by the parent Grid
            className="group bg-white rounded-xl border border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-indigo-200/50 hover:translate-y-[-6px] cursor-pointer relative"
            onClick={() => navigate(`/property/${property.id}`)}
            whileHover={{ scale: 1.02 }} // Added hover scale for extra pop
            whileTap={{ scale: 0.99 }}
        >
            
            {/* Image Container */}
            <div className="relative w-full h-48 sm:h-52 overflow-hidden"> 
                <motion.img
                    src={imageUrl} 
                    alt={property.title}
                    onError={(e) => {e.target.onerror = null; e.target.src = defaultImageUrl;}}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Tags and Price Overlay */}
                <div className="absolute top-0 left-0 right-0 p-3 flex justify-between items-start">
                    
                    {/* Tags - Well Set and Visually Distinct */}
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
                    </div>
                    
                    {/* Price - Displayed in Rupees (₹) */}
                    <span className="text-white font-extrabold text-xl sm:text-2xl drop-shadow-lg bg-black/40 px-3 py-1 rounded-lg">
                        {formatPrice(property.price)}
                    </span>
                </div>
            </div>

            <div className="p-4 sm:p-5"> 
                
                {/* Title */}
                <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 truncate mb-1">{property.title}</h2>
                
                {/* Location */}
                <p className="text-gray-500 flex items-center gap-1 text-sm font-medium">
                    <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" /> 
                    <span className="truncate">{property.location}</span>
                </p>
                
                {/* Details Block */}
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

                {/* View Details Button - Attractive and Full Width/Aligned */}
                <motion.button
                    onClick={(e) => {
                        e.stopPropagation(); 
                        navigate(`/property/${property.id}`);
                    }}
                    whileHover={{ scale: 1.02, y: -1 }} // Subtle lift on hover
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 w-full 
                            bg-indigo-600 text-white 
                            py-2.5 rounded-lg font-bold text-sm sm:text-base flex items-center justify-center gap-2 
                            border-2 border-indigo-600 shadow-lg shadow-indigo-500/50
                            transition-all duration-300 ease-in-out
                            hover:bg-white hover:text-indigo-600 hover:shadow-2xl hover:shadow-indigo-300/80"
                >
                    View Property <ArrowRight className="w-5 h-5" />
                </motion.button>
            </div>
        </motion.div>
    );
};

// --- Animation Variants for Grid Container ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            // Stagger the children cards' animation
            staggerChildren: 0.08, 
            delayChildren: 0.1 
        }
    }
};

// --- Main Properties Component (Search & State Management) ---
const Properties = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProperties = useMemo(() => {
        if (!searchTerm) {
            return propertiesData;
        }

        const lowerCaseSearch = searchTerm.toLowerCase();

        return propertiesData.filter(property => 
            property.title.toLowerCase().includes(lowerCaseSearch) ||
            property.location.toLowerCase().includes(lowerCaseSearch) ||
            property.tags?.some(tag => tag.toLowerCase().includes(lowerCaseSearch))
        );
    }, [searchTerm]);

    const handleClearSearch = () => {
        setSearchTerm("");
    };

    return (
        // Main component fade-in from top for a smooth page load
        <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="p-4 sm:p-6 md:p-10 bg-gray-50 min-h-screen font-sans"
        >
            <div className="max-w-7xl mx-auto">
                
                {/* Title */}
                <h1 className="text-3xl sm:text-2xl lg:text-3xl font-extrabold mb-8 pt-4 text-center text-gray-900 tracking-tight">
                    <span className="text-indigo-600">Curated Property</span> Index
                </h1>

                {/* Search Input - Added subtle spring transition */}
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                    className="mb-8 sm:mb-12 max-w-xl md:max-w-2xl mx-auto relative"
                >
                    <div className="flex items-center bg-white border border-gray-200 rounded-full shadow-lg p-2 sm:p-3 focus-within:ring-4 focus-within:ring-indigo-100 transition-all duration-300">
                        <Search className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 ml-2 mr-2 sm:mr-3 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search by location, title, or tag..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-grow text-base sm:text-lg border-none focus:outline-none placeholder-gray-400 text-gray-800"
                        />
                        {searchTerm && (
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleClearSearch}
                                className="p-1 rounded-full text-gray-500 hover:text-red-500 transition-colors mr-1"
                            >
                                <X className="w-5 h-5" />
                            </motion.button>
                        )}
                    </div>
                </motion.div>

                {/* Property Grid - Uses Staggered Animation */}
                {filteredProperties.length > 0 ? (
                    <motion.div 
                        key="property-grid" // Key change forces re-animation on filter
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        layout 
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8" 
                    >
                        {filteredProperties.map((property) => (
                            <PropertyCard 
                                key={property.id} 
                                property={property} 
                            />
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
                        <h2 className="text-2xl sm:text-3xl font-bold text-red-500 mb-3">No Properties Found 😞</h2>
                        <p className="text-gray-600 text-base sm:text-lg">
                            We couldn't find any properties matching "<span className="font-semibold text-gray-800">{searchTerm}</span>". Try a different search term or clear the filter.
                        </p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Properties;
