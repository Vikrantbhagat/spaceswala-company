import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Imports for other sections
import TestimonialsSection from "./TestimonialsSection";
import ServicesSection from "./ServicesSection";
import GallerySection from "./GallerySection";
import DesignProcessSection from "./DesignProcessSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import ArchitecturalDesign from "./ArchitecturalDesign";

const InteriorDesign = () => {
  const navigate = useNavigate();

  // 🎞 Slides for hero section
  const slides = [
    "https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg",
    "https://i.pinimg.com/1200x/44/90/a1/4490a1fbbc960ad9e64c3967c7545fed.jpg",
    "https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg",
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* 🏠 Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
<<<<<<< HEAD
        {/* --- Slide Transition --- */}
=======
>>>>>>> 2243b6559312424fe11c69c365ab3fb05fb42b2c
        <AnimatePresence mode="wait">
          {slides.map((slide, index) =>
            activeSlide === index ? (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <motion.img
                  src={slide}
                  alt={`Slide ${index}`}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 6, ease: "easeOut" }}
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40 z-10"></div>

<<<<<<< HEAD
        {/* 🔙 Back Button (Fixed for mobile) */}
        <div className="absolute z-20 left-6 top-24 sm:left-10 sm:top-24 md:top-28">
=======
        {/* 🔙 Back Button */}
        <div className="absolute top-24 left-10 z-20">
>>>>>>> 2243b6559312424fe11c69c365ab3fb05fb42b2c
          <button
            onClick={() => navigate("/services")}
            className="flex items-center gap-1 bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-all duration-300 shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        {/* ✨ Hero Content */}
        <motion.div
          className="relative z-20 text-white max-w-4xl p-6 mt-12 sm:mt-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-light mb-6 leading-tight"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
          >
            Home Interior Design{" "}
            <span className="text-blue-300 block sm:inline-block mt-2 sm:mt-0 ml-0 sm:ml-4">
              by Spaceswala
            </span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl mb-8 font-normal max-w-2xl mx-auto leading-relaxed text-blue-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            Maximizing Every Square Foot with Smart, Value-Driven Interior
            Design Solutions
          </motion.p>

          {/* ✅ NEW MODERN ANIMATED BUTTON */}
          <motion.button
            onClick={() => navigate("/packages")}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 25px rgba(59,130,246,0.7)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="
              mt-4 px-10 py-3 
              text-lg font-medium 
              rounded-full 
              bg-gradient-to-r from-blue-500 to-blue-700 
              text-white 
              shadow-xl 
              backdrop-blur-md
              hover:from-blue-600 hover:to-blue-800
              transition-all duration-300
            "
          >
            View Packages
          </motion.button>
        </motion.div>
      </section>

      {/* Sections */}
      <WhyChooseUsSection />
      <DesignProcessSection />
<<<<<<< HEAD

      {/* 🧱 Architectural Design Section */}
=======
>>>>>>> 2243b6559312424fe11c69c365ab3fb05fb42b2c
      <ArchitecturalDesign />
      <ServicesSection />
      <GallerySection />
      <TestimonialsSection />
    </div>
  );
};

export default InteriorDesign;
