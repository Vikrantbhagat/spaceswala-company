import React, { useRef, useState } from "react";
import { MapPin, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// --- Property Data ---
const properties = [
  {
    id: 1,
    title: "Luxury Penthouse with Skyline Views",
    location: "Mumbai, Maharashtra",
    image:
      "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg",
    price: "8.5 Cr",
    type: "Residential",
  },
  {
    id: 2,
    title: "Smart Villa with Home Automation",
    location: "Bangalore, Karnataka",
    image:
      "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg",
    price: "5.2 Cr",
    type: "Residential",
  },
  {
    id: 3,
    title: "Premium Retail Space",
    location: "Delhi, NCR",
    image:
      "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600",
    price: "12 Cr",
    type: "Commercial",
  },
  {
    id: 4,
    title: "Coastal Beachfront Plot",
    location: "Pune, Maharashtra",
    image:
      "https://i.pinimg.com/736x/26/d8/30/26d830aad6666cfb41a2a81ccbb7fa14.jpg",
    price: "9.5 Cr",
    type: "Land Plot",
  },
  {
    id: 5,
    title: "Heritage Townhouse",
    location: "Kolkata, Alipore",
    image:
      "https://i.pinimg.com/1200x/68/a4/1f/68a41f18627ba8fa5988098d6fd07a6f.jpg",
    price: "5.5 Cr",
    type: "Townhouse",
  },
];

// --- Property Card ---
const PropertyCard = ({ prop }) => {
  const [isHovered, setIsHovered] = useState(false);

  const letterVariants = {
    initial: { y: 0, opacity: 1 },
    hover: {
      y: -10,
      opacity: 0.8,
      transition: { duration: 0.3, type: "spring", stiffness: 100, damping: 10 },
    },
  };

  const overlayVariants = {
    initial: { opacity: 0, scaleY: 0.1, transformOrigin: "bottom" },
    hover: {
      opacity: 1,
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.65, 0.05, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className="flex-shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[420px] sm:h-[460px] mr-6 rounded-2xl overflow-hidden cursor-pointer relative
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
      <div className="relative h-2/3">
        <img
          src={prop.image}
          alt={prop.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Liquid Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-blue-400/30 to-transparent mix-blend-color-dodge"
          variants={overlayVariants}
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
        />

        {/* Type Tag */}
        <div className="absolute top-4 left-4 text-xs font-light tracking-wide px-3 py-1.5 rounded-full bg-blue-600 text-white uppercase">
          {prop.type}
        </div>
      </div>

      {/* Details */}
      <div className="p-5 sm:p-6 h-1/3 flex flex-col justify-between text-gray-900 bg-white/80 backdrop-blur-md">
        <h3 className="font-light leading-snug tracking-wide text-lg sm:text-xl md:text-2xl text-gray-800">
          <motion.span
            className="inline-block"
            initial="initial"
            animate={isHovered ? "hover" : "initial"}
            transition={{ staggerChildren: 0.02 }}
          >
            {prop.title.split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-1 sm:mr-2">
                {word.split("").map((letter, j) => (
                  <motion.span key={j} variants={letterVariants} className="inline-block">
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.span>
        </h3>

        <div className="mt-3 pt-2 border-t border-gray-200 flex items-center justify-between">
          <p className="flex items-center text-xs sm:text-sm font-light text-gray-600 tracking-wide">
            <MapPin size={14} className="mr-2 text-blue-500" /> {prop.location}
          </p>
          <p className="text-sm sm:text-lg font-normal text-green-600 tracking-wide">{prop.price}</p>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Carousel ---
export default function FeaturedPropertyCarousel() {
  const scrollRef = useRef(null);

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
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scroll-smooth pb-6 custom-scrollbar-hide"
          >
            {properties.map((p) => (
              <PropertyCard key={p.id} prop={p} />
            ))}
          </div>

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
        <style jsx global>{`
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
