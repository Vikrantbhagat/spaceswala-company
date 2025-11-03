// src/components/HouseKeeping.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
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
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const HouseKeeping = () => {
  const navigate = useNavigate();
  const handleCardClick = (id) => navigate(`/housekeeping/${id}`);

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* 🏠 HERO SECTION */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Image */}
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

        {/* 🔙 Back Button */}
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
          className="relative z-10 max-w-3xl text-center space-y-6 px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-light mb-6 leading-tight text-white">
            <span className="text-blue-400">Spaceswala</span>{" "}
            <span className="text-white block sm:inline-block mt-2 sm:mt-0 ml-0 sm:ml-4">
              Housekeeping
            </span>{" "}
            Services
          </h1>

          <p className="text-xl sm:text-2xl font-light text-gray-200 leading-relaxed">
            Premium cleaning and property care — because your space deserves
            nothing less than perfection.
          </p>
        </motion.div>
      </section>

      {/* 🌟 FEATURES BANNER */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-8">
        <motion.div
          className="max-w-7xl mx-auto px-6"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            {[
              { icon: <Award className="h-6 w-6" />, text: "Award Winning Service" },
              { icon: <Users className="h-6 w-6" />, text: "Expert Cleaners" },
              { icon: <Clock4 className="h-6 w-6" />, text: "24/7 Available" },
              { icon: <Recycle className="h-6 w-6" />, text: "Eco Friendly" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex items-center gap-3 justify-center"
              >
                <div className="bg-white/20 p-2 rounded-lg">{item.icon}</div>
                <span className="font-semibold text-sm md:text-base">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 🧹 SERVICES GRID */}
      <section id="packages" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-4">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600 font-light text-sm">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Premium <span className="text-blue-600">Housekeeping</span> Packages
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated cleaning packages designed to meet every need and budget.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
        >
          {housekeepingData.map((service, i) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              whileHover={{
                scale: 1.05,
                rotateX: 4,
                rotateY: -4,
                boxShadow: "0 25px 40px rgba(0,0,0,0.15)",
              }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 cursor-pointer relative group"
              onClick={() => handleCardClick(service.id)}
            >
              {/* 🖼️ Image with Fade & Overlay */}
              <motion.div
                className="relative overflow-hidden"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Popular
                </div>
              </motion.div>

              {/* 🧾 Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <Heart className="h-5 w-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <Leaf className="h-4 w-4" />
                    <span className="text-sm">Eco-Friendly</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">₹{service.price}</p>
                    <p className="text-gray-500 text-sm">per session</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-2 rounded-full font-semibold text-sm flex items-center gap-2 shadow-md"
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
