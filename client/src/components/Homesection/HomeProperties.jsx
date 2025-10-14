import React, { useEffect, useRef, useState } from "react";
import { MapPin, Tag } from "lucide-react";
import { motion } from "framer-motion";

const properties = [
  {
    id: 1,
    title: "Luxury Penthouse with Skyline Views",
    location: "Mumbai, Maharashtra",
    image:
      "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg",
    price: "₹8.5 Cr",
    type: "Residential",
  },
  {
    id: 2,
    title: "Smart Villa with Home Automation",
    location: "Bangalore, Karnataka",
    image:
      "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg",
    price: "₹5.2 Cr",
    type: "Residential",
  },
  {
    id: 3,
    title: "Premium Retail Space",
    location: "Delhi, NCR",
    image:
      "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600",
    price: "₹12 Cr",
    type: "Commercial",
  },
  {
    id: 4,
    title: "Coastal Beachfront Plot",
    location: "Goa, Candolim Beach",
    image:
      "https://i.pinimg.com/736x/26/d8/30/26d830aad6666cfb41a2a81ccbb7fa14.jpg",
    price: "₹9.5 Cr",
    type: "Land Plot",
  },
  {
    id: 5,
    title: "Heritage Townhouse",
    location: "Kolkata, Alipore",
    image:
      "https://i.pinimg.com/1200x/68/a4/1f/68a41f18627ba8fa5988098d6fd07a6f.jpg",
    price: "₹5.5 Cr",
    type: "Townhouse",
  },
];

const PropertyCard = ({ prop, heightClass, onHover, onLeave }) => (
  <div
    className={`flex-shrink-0 w-[300px] sm:w-[350px] lg:w-[380px] ${heightClass} bg-white rounded-xl shadow-xl overflow-hidden mr-6 cursor-pointer`}
    onMouseEnter={(e) => onHover(e, prop)}
    onMouseLeave={onLeave}
  >
    <div className={`relative ${heightClass} overflow-hidden`}>
      <img
        src={prop.image}
        alt={prop.title}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
      <span className="absolute top-4 right-4 bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg opacity-90">
        {prop.type}
      </span>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
    </div>
    <div className="p-4 flex flex-col justify-between h-auto">
      <div>
        <h3 className="font-extrabold text-gray-900 leading-snug text-xl">{prop.title}</h3>
        <p className="flex items-center text-sm mt-1 text-gray-500 font-medium">
          <MapPin size={16} className="mr-1 text-blue-500" /> {prop.location}
        </p>
      </div>
      <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
        <p className="text-sm uppercase font-semibold text-gray-600 tracking-wider">
          Starting Price
        </p>
        <p className="text-xl font-bold text-blue-700 flex items-center">
          <Tag size={18} className="mr-1 text-blue-500 hidden sm:inline" /> {prop.price}
        </p>
      </div>
    </div>
  </div>
);

export default function FeaturedPropertyCarousel() {
  const scrollRef = useRef(null);
  const [hoveredProperty, setHoveredProperty] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;
    let scrollInterval;

    const startScroll = () => {
      scrollInterval = setInterval(() => {
        if (!scrollContainer) return;
        scrollAmount += 1;
        if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
          scrollAmount = 0;
        }
        scrollContainer.scrollTo({ left: scrollAmount, behavior: "smooth" });
      }, 30);
    };

    startScroll();
    return () => clearInterval(scrollInterval);
  }, []);

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX + 20, y: e.clientY + 20 });
  };

  const handleHover = (e, prop) => {
    setHoveredProperty(prop);
    handleMouseMove(e);
  };

  const handleLeave = () => setHoveredProperty(null);

  return (
    <section
      className="py-20 max-w-7xl mx-auto px-6 font-sans relative"
      onMouseMove={handleMouseMove}
    >
      <div className="mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
          Featured Prime Listings
        </h2>
        <p className="text-lg text-gray-600 border-b-2 border-blue-600/20 inline-block pb-1">
          Handpicked properties for our most discerning clients.
        </p>
      </div>

      <div ref={scrollRef} className="flex overflow-x-auto scroll-smooth scrollbar-hide">
        {properties.map((prop) => (
          <PropertyCard
            key={prop.id}
            prop={prop}
            heightClass="h-[300px] sm:h-[350px]"
            onHover={handleHover}
            onLeave={handleLeave}
          />
        ))}
      </div>

      {/* ✨ Compact Hover Preview Card ✨ */}
      {hoveredProperty && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            top: cursorPos.y,
            left: cursorPos.x,
          }}
          className="fixed w-30 p-2 bg-white/95 rounded-lg shadow-lg pointer-events-none z-50 border border-gray-200"
        >
          <img
            src={hoveredProperty.image}
            alt={hoveredProperty.title}
            className="w-full h-10 object-cover  mb-2"
          />
          <h3 className="font-semibold text-sm text-gray-900 leading-tight line-clamp-2">
            {hoveredProperty.title}
          </h3>
          <p className="flex items-center text-xs mt-1 text-gray-600 font-medium">
            <MapPin size={12} className="mr-1 text-blue-500" />
            {hoveredProperty.location}
          </p>
          <p className="mt-1 font-semibold text-blue-700 text-sm flex items-center">
            <Tag size={14} className="mr-1 text-blue-500" /> {hoveredProperty.price}
          </p>
        </motion.div>
      )}
    </section>
  );
}
