// src/components/HouseKeeping.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Star,
  Heart,
  Leaf,
  Target,
  Award,
  Users,
  Clock4,
  Recycle,
} from "lucide-react";

import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";
import FAQSection from "./FAQSection";
import TestimonialSection from "./TestimonialSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const containerStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const HouseKeeping = () => {
  const navigate = useNavigate();
  const handleCardClick = (id) => navigate(`/housekeeping/${id}`);

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* 🏠 HERO SECTION */}
      <section className="relative h-[80vh] sm:h-[80vh] md:h-[100vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://i.pinimg.com/1200x/40/4e/a9/404ea942258441ef89d52ed5e4923c68.jpg')",
            filter: "brightness(0.65)",
          }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-blue-900/30 to-black/70"></div>

        {/* 🔙 Back Button - position fixed as in desktop */}
        <div className="absolute top-24 left-10 z-20">
          <button
            onClick={() => navigate("/services")}
            className="flex items-center gap-1 bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-all duration-300 shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        {/* Hero Text */}
        <motion.div
          className="relative z-10 max-w-3xl text-center space-y-4 sm:space-y-6 px-4 sm:px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 sm:mb-6 leading-tight text-white">
            <span className="text-blue-400">Spaceswala</span>{" "}
            <span className="text-white block sm:inline-block mt-2 sm:mt-0 ml-0 sm:ml-4">
              Housekeeping
            </span>{" "}
            Services
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-light text-gray-200 leading-relaxed">
            Premium cleaning and property care — because your space deserves
            nothing less than perfection.
          </p>
        </motion.div>
      </section>

      {/* 🌟 FEATURES BANNER */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-6 sm:py-8">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 text-white text-xs sm:text-sm">
            {[
              { icon: <Award className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Award Winning Service" },
              { icon: <Users className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Expert Cleaners" },
              { icon: <Clock4 className="h-5 w-5 sm:h-6 sm:w-6" />, text: "24/7 Available" },
              { icon: <Recycle className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Eco Friendly" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 text-center sm:text-left"
              >
                <div className="bg-white/20 p-2 rounded-lg">{item.icon}</div>
                <span className="font-semibold">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 🧹 SERVICES GRID */}
      <section id="packages" className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full mb-4 mx-auto">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600 font-light text-xs sm:text-sm">OUR SERVICES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">
            Premium <span className="text-blue-600">Housekeeping</span> Packages
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
            Choose from our carefully curated cleaning packages designed to meet every need and budget.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {housekeepingData.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 cursor-pointer relative group"
              onClick={() => handleCardClick(service.id)}
            >
              {/* 🖼️ Image */}
              <motion.div className="relative overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="h-44 sm:h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-yellow-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  Popular
                </div>
              </motion.div>

              {/* 🧾 Content */}
              <div className="p-4 sm:p-5 space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <Heart className="h-4 w-4 text-gray-400 group-hover:text-red-500 transition-colors" />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Clock className="h-3 w-3" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <Leaf className="h-3 w-3" />
                    <span>Eco-Friendly</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="text-base sm:text-lg font-bold text-blue-600">₹{service.price}</p>
                    <p className="text-gray-500 text-xs">per session</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-semibold text-xs sm:text-sm flex items-center gap-1 shadow-md"
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 📋 PLANS SECTION */}
      <HousekeepingPlans />

      {/* 🌟 WHY CHOOSE US SECTION */}
      <WhyChooseUsSection />

      {/* 💬 FAQ SECTION */}
      <FAQSection />

      {/* 🌟 TESTIMONIAL SECTION */}
      <TestimonialSection />
    </div>
  );
};

export default HouseKeeping;
