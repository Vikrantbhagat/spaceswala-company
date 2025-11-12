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

  const slides = [
    "https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg",
    "https://i.pinimg.com/1200x/44/90/a1/4490a1fbbc960ad9e64c3967c7545fed.jpg",
    "https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg",
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="font-sans text-gray-800 bg-white w-full overflow-hidden">

      {/* HERO */}
      <section className="relative h-[90vh] sm:h-screen flex items-center justify-center text-center overflow-hidden">

        {/* Slides */}
        <AnimatePresence mode="wait">
          {slides.map(
            (slide, index) =>
              activeSlide === index && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 1.2 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <motion.img
                    src={slide}
                    alt={`Slide ${index}`}
                    className="w-full h-full object-cover object-center"
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 6 }}
                  />
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 sm:bg-gradient-to-r sm:from-black/70 sm:via-black/50 sm:to-black/40 z-10"></div>

        {/* ✅ UPDATED BACK BUTTON (lower + smaller on mobile) */}
        <div className="absolute top-20 left-4 sm:top-20 sm:left-10 z-20">
          <button
            onClick={() => navigate("/services")}
            className="
              flex items-center gap-1 
              bg-white text-gray-800 
              px-2 py-1             
              sm:px-3 sm:py-1.5    
              rounded-full 
              text-[10px]          
              sm:text-sm           
              font-medium 
              shadow-md 
              hover:bg-gray-100 
              transition-all duration-300
            "
          >
            <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* HERO CONTENT */}
        <motion.div
          className="relative z-20 text-white px-4 sm:px-6 max-w-4xl mt-10 sm:mt-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-3xl sm:text-5xl md:text-7xl font-light mb-4 sm:mb-6 leading-tight"
          >
            Home Interior Design{" "}
            <span className="text-blue-300 block sm:inline-block mt-1 sm:mt-0 sm:ml-3">
              by Spaceswala
            </span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 max-w-2xl mx-auto"
          >
            Maximizing Every Square Foot with Smart, Value-Driven Interior
            Design Solutions
          </motion.p>

          <motion.button
            onClick={() => navigate("/packages")}
            className="mt-2 sm:mt-4 px-8 sm:px-10 py-2.5 sm:py-3 text-sm sm:text-lg font-medium rounded-full bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-xl hover:from-blue-600 hover:to-blue-800 transition-all"
          >
            View Packages
          </motion.button>
        </motion.div>
      </section>

      {/* SECTIONS */}
      <WhyChooseUsSection />

      {/* 🧩 Design Process Section */}
      <DesignProcessSection />
      <ArchitecturalDesign />

      {/* 🛠 Services Section */}
      <ServicesSection />

      {/* 🖼 Gallery Section */}
      <GallerySection />

      {/* 💬 Testimonials Section */}
      <TestimonialsSection />

    </div>
  );
};

export default InteriorDesign;
