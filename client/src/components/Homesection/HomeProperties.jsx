import React, { useRef, useState } from "react";
import { MapPin, TrendingUp, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

// --- Property Data ---
const properties = [
  { id: 1, title: "Luxury Penthouse with Skyline Views", location: "Mumbai, Maharashtra", image: "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg", price: "₹8.5 Cr", type: "Residential" },
  { id: 2, title: "Smart Villa with Home Automation", location: "Bangalore, Karnataka", image: "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg", price: "₹5.2 Cr", type: "Residential" },
  { id: 3, title: "Premium Retail Space", location: "Delhi, NCR", image: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600", price: "₹12 Cr", type: "Commercial" },
  { id: 4, title: "Coastal Beachfront Plot", location: "Goa, Candolim Beach", image: "https://i.pinimg.com/736x/26/d8/30/26d830aad6666cfb41a2a81ccbb7fa14.jpg", price: "₹9.5 Cr", type: "Land Plot" },
  { id: 5, title: "Heritage Townhouse", location: "Kolkata, Alipore", image: "https://i.pinimg.com/1200x/68/a4/1f/68a41f18627ba8fa5988098d6fd07a6f.jpg", price: "₹5.5 Cr", type: "Townhouse" },
];

// --- Property Card Component ---
const PropertyCard = ({ prop }) => {
  const [isHovered, setIsHovered] = useState(false);

  const letterVariants = {
    initial: { y: 0, opacity: 1 },
    hover: { y: -10, opacity: 0.8, transition: { duration: 0.3, type: "spring", stiffness: 100, damping: 10 } },
  };

  const overlayVariants = {
    initial: { opacity: 0, scaleY: 0.1, transformOrigin: 'bottom' },
    hover: { opacity: 1, scaleY: 1, transition: { duration: 0.5, ease: [0.65, 0.05, 0.36, 1] } },
  };

  return (
    <motion.div
      className="flex-shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[400px] sm:h-[450px] mr-6 bg-white rounded-xl overflow-hidden border border-gray-200 cursor-pointer relative font-sans shadow-lg hover:shadow-2xl transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Image */}
      <div className="relative h-2/3">
        <img
          src={prop.image}
          alt={prop.title}
          className="w-full h-full object-cover transition-opacity duration-300"
        />

        {/* Liquid Overlay */}
        <motion.div
          className="absolute inset-0 bg-blue-200/30 mix-blend-color-dodge"
          variants={overlayVariants}
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
        />

        {/* Type Tag */}
        <div className="absolute top-4 left-4 text-xs font-medium px-3 py-1.5 rounded-full bg-blue-500 text-white uppercase tracking-widest">
          {prop.type}
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-6 h-1/3 flex flex-col justify-between text-gray-900">
        <h3 className="font-semibold leading-tight text-lg sm:text-2xl overflow-hidden">
          <motion.span
            className="inline-block"
            initial="initial"
            animate={isHovered ? "hover" : "initial"}
            transition={{ staggerChildren: 0.02 }}
          >
            {prop.title.split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-1 sm:mr-2">
                {word.split("").map((letter, index) => (
                  <motion.span key={index} variants={letterVariants} className="inline-block font-normal">
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.span>
        </h3>

        <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-200 flex items-center justify-between">
          <p className="flex items-center text-xs sm:text-sm font-medium text-gray-500">
            <MapPin size={14} className="mr-1 sm:mr-2 text-blue-500" /> {prop.location}
          </p>
          <p className="text-sm sm:text-xl font-semibold text-green-500 flex items-center">
            <DollarSign size={16} className="mr-1" /> {prop.price}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Carousel Component ---
export default function FeaturedPropertyCarousel() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 relative bg-gray-50 font-sans">
      
      {/* Header */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mb-8 md:mb-12">Featured Properties</h2>

      {/* Carousel */}
      <div className="relative">
        <div 
          ref={scrollRef} 
          className="flex overflow-x-auto scroll-smooth pb-4 sm:pb-6 custom-scrollbar-hide"
        >
          {properties.map((prop) => (
            <PropertyCard key={prop.id} prop={prop} />
          ))}
        </div>

        {/* Floating Glass Scroll Buttons */}
        <motion.button 
          whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.05)" }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scroll('left')}
          className="hidden sm:flex absolute left-2 md:left-0 top-1/2 transform -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/30 backdrop-blur-md text-gray-900 flex items-center justify-center shadow-md z-20 transition-all"
        >
          <TrendingUp size={20} className="rotate-180" />
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.1, backgroundColor: "rgba(59,130,246,0.1)" }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scroll('right')}
          className="hidden sm:flex absolute right-2 md:right-0 top-1/2 transform -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-blue-100/30 backdrop-blur-md text-blue-600 flex items-center justify-center shadow-md z-20 transition-all"
        >
          <TrendingUp size={20} />
        </motion.button>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        .custom-scrollbar-hide::-webkit-scrollbar { display: none; }
        .custom-scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .mix-blend-color-dodge { mix-blend-mode: color-dodge; }
      `}</style>
    </section>
  );
}
