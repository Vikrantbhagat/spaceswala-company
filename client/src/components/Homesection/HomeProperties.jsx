import React from "react";
import { useRef, useState, useEffect } from "react";
import { MapPin, TrendingUp, Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Helper function to format price
const formatPrice = (price) => {
  if (typeof price === "string") return price;
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lac`;
  } else {
    return `₹${price.toLocaleString("en-IN")}`;
  }
};

// --- Property Card ---
const PropertyCard = ({ prop }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const navigate = useNavigate();

  // Check if user is logged in
  const isUserLoggedIn = () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    return !!token;
  };

  // Handle like button click
  const handleLike = (e) => {
    e.stopPropagation();
    if (!isUserLoggedIn()) {
      alert("Please login to like properties");
      navigate("/login");
      return;
    }
    setIsLiked(!isLiked);
  };

  // Handle add to cart button click
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!isUserLoggedIn()) {
      alert("Please login to add properties to cart");
      navigate("/login");
      return;
    }
    alert("Property added to cart!");
  };

  return (
    <motion.div
      className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] h-[480px] sm:h-[520px] mr-6 rounded-2xl overflow-hidden cursor-pointer relative
                 border border-transparent shadow-[0_0_20px_rgba(255,255,255,0.1),0_0_30px_rgba(37,99,235,0.3)]
                 hover:shadow-[0_0_35px_rgba(59,130,246,0.5),0_0_65px_rgba(37,99,235,0.6)]
                 transition-all duration-500 font-sans bg-white/10 backdrop-blur-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Image */}
      <div className="relative h-1/2">
        <img
          src={prop.image}
          alt={prop.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Liquid Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-blue-400/30 to-transparent mix-blend-color-dodge"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Type Tag */}
        <div className="absolute top-4 left-4 text-xs font-light tracking-wide px-3 py-1.5 rounded-full bg-blue-600 text-white uppercase">
          {prop.type}
        </div>
      </div>

      {/* Details */}
      <div className="p-5 h-1/2 flex flex-col justify-between text-gray-900 bg-white/90 backdrop-blur-md relative">
        {/* Title */}
        <h3 className="font-semibold leading-tight text-base sm:text-lg text-gray-800 line-clamp-2">
          {prop.title}
        </h3>

        {/* Location */}
        <p className="flex items-center text-xs sm:text-sm font-light text-gray-600 mt-2">
          <MapPin size={14} className="mr-1 text-blue-500 flex-shrink-0" />
          <span className="line-clamp-1">{prop.location}</span>
        </p>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
          {prop.description || "Beautiful property with modern amenities and excellent location. Perfect for families and professionals."}
        </p>

        {/* Price and Icons Row */}
        <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
          <p className="text-lg sm:text-xl font-bold text-green-600">{prop.price}</p>

          {/* Like and Cart Icons - Right Bottom */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={`p-2 rounded-full backdrop-blur-md transition-all ${isLiked
                  ? "bg-red-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-red-100"
                }`}
            >
              <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="p-2 rounded-full bg-gray-200 backdrop-blur-md text-gray-700 hover:bg-blue-100 transition-all"
            >
              <ShoppingCart size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Carousel ---
export default function FeaturedPropertyCarousel() {
  const scrollRef = useRef(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch properties from all three APIs
  useEffect(() => {
    const fetchAllProperties = async () => {
      try {
        setLoading(true);

        // Fallback data in case all APIs fail
        const fallbackProperties = [
          {
            id: "fallback-1",
            title: "Luxury Penthouse with Skyline Views",
            location: "Mumbai, Maharashtra",
            image: "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg",
            price: "₹8.5 Cr",
            description: "Stunning penthouse with panoramic city views, modern amenities, and premium finishes.",
            type: "Residential",
          },
          {
            id: "fallback-2",
            title: "Smart Villa with Home Automation",
            location: "Bangalore, Karnataka",
            image: "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg",
            price: "₹5.2 Cr",
            description: "Contemporary villa featuring smart home technology, spacious rooms, and beautiful landscaping.",
            type: "Residential",
          },
          {
            id: "fallback-3",
            title: "Premium Retail Space",
            location: "Delhi, NCR",
            image: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600",
            price: "₹12 Cr",
            description: "Prime commercial space in high-traffic area, perfect for retail business with excellent visibility.",
            type: "Commercial",
          },
        ];

        // Fetch from all three APIs in parallel with individual error handling
        const [commercialRes, sellRes, rentRes] = await Promise.all([
          axios.get("http://localhost:5000/api/commercialproperties").catch(() => {
            return { data: { success: false, data: [] } };
          }),
          axios.get("http://localhost:5000/api/sellproperty").catch(() => {
            return { data: { success: false, data: [] } };
          }),
          axios.get("http://localhost:5000/api/rentproperties").catch(() => {
            return { data: { success: false, data: [] } };
          })
        ]);

        // Extract data from responses with multiple fallback checks
        let commercialData = [];
        let sellData = [];
        let rentData = [];

        // Handle commercial data
        if (commercialRes?.data) {
          if (Array.isArray(commercialRes.data.data)) {
            commercialData = commercialRes.data.data;
          } else if (Array.isArray(commercialRes.data)) {
            commercialData = commercialRes.data;
          }
        }

        // Handle sell data
        if (sellRes?.data) {
          if (Array.isArray(sellRes.data.data)) {
            sellData = sellRes.data.data;
          } else if (Array.isArray(sellRes.data)) {
            sellData = sellRes.data;
          }
        }

        // Handle rent data
        if (rentRes?.data) {
          if (Array.isArray(rentRes.data.data)) {
            rentData = rentRes.data.data;
          } else if (Array.isArray(rentRes.data)) {
            rentData = rentRes.data;
          }
        }

        // Transform and combine all properties
        const allProperties = [];

        // Add commercial properties
        commercialData.forEach((prop, index) => {
          if (prop) {
            const property = {
              id: prop._id || prop.id || `commercial-${index}-${Date.now()}`,
              title: prop.title || prop.name || prop.propertyName || `Commercial Property ${index + 1}`,
              location: prop.location || prop.complex || prop.address || prop.city || "Location not specified",
              image: prop.image || prop.images?.[0] || prop.photo || "https://img.freepik.com/free-vector/modern-office-building-flat-style_23-2147502524.jpg",
              price: formatPrice(prop.price || prop.amount || 0),
              description: prop.description || prop.desc || "Premium commercial property with excellent amenities and prime location.",
              type: "Commercial"
            };
            allProperties.push(property);
          }
        });

        // Add sell properties
        sellData.forEach((prop, index) => {
          if (prop) {
            const property = {
              id: prop._id || prop.id || `sell-${index}-${Date.now()}`,
              title: prop.title || prop.name || prop.propertyName || `Property for Sale ${index + 1}`,
              location: prop.location || prop.address || prop.complex || prop.city || "Location not specified",
              image: prop.image || prop.images?.[0] || prop.photo || "https://img.freepik.com/free-vector/modern-office-building-flat-style_23-2147502524.jpg",
              price: formatPrice(prop.price || prop.amount || 0),
              description: prop.description || prop.desc || "Beautiful residential property perfect for families with modern amenities.",
              type: "For Sale"
            };
            allProperties.push(property);
          }
        });

        // Add rent properties
        rentData.forEach((prop, index) => {
          if (prop) {
            const property = {
              id: prop._id || prop.id || `rent-${index}-${Date.now()}`,
              title: prop.title || prop.name || prop.propertyName || `Property for Rent ${index + 1}`,
              location: prop.location || prop.address || prop.complex || prop.city || "Location not specified",
              image: prop.image || prop.images?.[0] || prop.photo || "https://img.freepik.com/free-vector/modern-office-building-flat-style_23-2147502524.jpg",
              price: formatPrice(prop.price || prop.amount || 0),
              description: prop.description || prop.desc || "Spacious rental property with excellent connectivity and modern facilities.",
              type: "For Rent"
            };
            allProperties.push(property);
          }
        });

        // If no properties from APIs, use fallback data
        if (allProperties.length === 0) {
          setProperties(fallbackProperties);
        } else {
          // Shuffle the array randomly
          const shuffled = allProperties.sort(() => Math.random() - 0.5);
          setProperties(shuffled);
        }
      } catch (error) {
        // Use fallback data on error
        setProperties([
          {
            id: "fallback-1",
            title: "Luxury Penthouse with Skyline Views",
            location: "Mumbai, Maharashtra",
            image: "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg",
            price: "₹8.5 Cr",
            description: "Stunning penthouse with panoramic city views.",
            type: "Residential",
          },
          {
            id: "fallback-2",
            title: "Smart Villa with Home Automation",
            location: "Bangalore, Karnataka",
            image: "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg",
            price: "₹5.2 Cr",
            description: "Contemporary villa with smart technology.",
            type: "Residential",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProperties();
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <div
      className="min-h-screen py-16 md:py-24 font-sans text-white relative"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #cbd3e8ff 35%, #2563eb 65%, #3b82f6 85%, #60a5fa 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wider text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Featured <span className="text-black">Properties</span>
        </motion.h2>

        {/* Carousel */}
        <div className="relative">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
              <p className="mt-4 text-white">Loading properties...</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white text-lg">No properties available at the moment.</p>
            </div>
          ) : (
            <div
              ref={scrollRef}
              className="flex overflow-x-auto scroll-smooth pb-6 custom-scrollbar-hide"
            >
              {properties.map((p) => (
                <PropertyCard key={p.id} prop={p} />
              ))}
            </div>
          )}

          {/* Floating Scroll Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("left")}
            className="hidden sm:flex absolute left-3 md:left-0 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full 
                       bg-white/20 backdrop-blur-md text-white items-center justify-center shadow-lg z-20 transition-all"
          >
            <TrendingUp size={20} className="rotate-180" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("right")}
            className="hidden sm:flex absolute right-3 md:right-0 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full 
                       bg-white/20 backdrop-blur-md text-white items-center justify-center shadow-lg z-20 transition-all"
          >
            <TrendingUp size={20} />
          </motion.button>
        </div>

        {/* Global Font + Scrollbar Style */}
        <style>{`
          @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400&display=swap");
          .font-sans {
            font-family: "Plus Jakarta Sans", sans-serif;
          }
          .custom-scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .custom-scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </div>
    </div>
  );
}
