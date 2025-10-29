// src/components/HouseKeeping.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Clock,
  Truck,
  CalendarCheck,
  HandCoins,
  Star,
  Award,
  Users,
  Clock4,
  Recycle,
  Leaf,
  Zap,
  Heart,
  Crown,
  Target,
  Shield // Add this import
} from "lucide-react";
import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";
import FAQSection from "./FAQSection";
import TestimonialSection from "./TestimonialSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const HouseKeeping = () => {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate(`/housekeeping/${id}`);
  };

  return (
    <div className="mt-20 font-['Outfit']">
      {/* 🏠 HERO SECTION */}
      <section
        className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/40/4e/a9/404ea942258441ef89d52ed5e4923c68.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-blue-900/30 to-black/70"></div>
        
        {/* Animated floating elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <Sparkles className="h-8 w-8 text-yellow-400" />
        </div>
        <div className="absolute bottom-20 right-10 animate-pulse">
          <Star className="h-6 w-6 text-white" />
        </div>

        <motion.div
          className="relative z-10 max-w-3xl text-center space-y-6 px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-4">
            <motion.div
              className="bg-white/20 p-4 rounded-full backdrop-blur-sm"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Crown className="h-12 w-12 text-yellow-400" />
            </motion.div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-extralight text-white drop-shadow-lg">
            Spaceswala{" "}
            <span className="text-[#3BAFDA] font-semibold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Housekeeping
            </span>{" "}
            Services
          </h1>
          <p className="text-xl sm:text-2xl font-light text-gray-200 leading-relaxed">
            Premium cleaning and property care — because your space deserves
            nothing less than perfection.
          </p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex gap-4 justify-center mt-8"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.button
              onClick={() => navigate("/contact")}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 175, 218, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#3BAFDA] to-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all flex items-center gap-2"
            >
              <Zap className="h-5 w-5" />
              Book Instant Cleaning
            </motion.button>
            <motion.button
              onClick={() => navigate("/plans")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-6 py-4 rounded-full font-semibold transition-all backdrop-blur-sm"
            >
              View Plans
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* 🌟 FEATURES BANNER */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-8">
        <motion.div 
          className="max-w-7xl mx-auto px-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            {[
              { icon: <Award className="h-6 w-6" />, text: "Award Winning Service" },
              { icon: <Users className="h-6 w-6" />, text: "Expert Cleaners" },
              { icon: <Clock4 className="h-6 w-6" />, text: "24/7 Available" },
              { icon: <Recycle className="h-6 w-6" />, text: "Eco Friendly" }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex items-center gap-3 justify-center"
              >
                <div className="bg-white/20 p-2 rounded-lg">
                  {item.icon}
                </div>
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
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-4">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600 font-semibold text-sm">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Premium <span className="text-blue-600">Housekeeping</span> Packages
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated cleaning packages designed to meet every need and budget
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {housekeepingData.map((service, i) => (
            <motion.div
              key={service.id}
              whileHover={{ 
                scale: 1.03, 
                y: -8,
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)"
              }}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all cursor-pointer border border-gray-100 group"
              onClick={() => handleCardClick(service.id)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Popular
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <Heart className="h-5 w-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <Leaf className="h-4 w-4" />
                    <span className="text-sm">Eco-Friendly</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">₹{service.price}</p>
                    <p className="text-gray-500 text-sm">per session</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-2 rounded-full font-semibold text-sm flex items-center gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 📋 PLANS SECTION */}
      <HousekeepingPlans />

      {/* ⚙️ HOW IT WORKS SECTION */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
              <Zap className="h-4 w-4 text-blue-600" />
              <span className="text-blue-600 font-semibold text-sm">HOW IT WORKS</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple <span className="text-blue-600">4-Step</span> Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
              Getting your space cleaned has never been easier. Just follow these simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-16 left-20 right-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 z-0"></div>
            
            {[
              {
                icon: <CalendarCheck className="h-8 w-8 text-white" />,
                bg: "from-purple-500 to-pink-500",
                title: "Book Your Service",
                desc: "Choose your preferred cleaning plan and schedule online or via call.",
                step: "01"
              },
              {
                icon: <Truck className="h-8 w-8 text-white" />,
                bg: "from-blue-500 to-cyan-400",
                title: "We Arrive On Time",
                desc: "Our trained professionals arrive fully equipped for the task.",
                step: "02"
              },
              {
                icon: <Sparkles className="h-8 w-8 text-white" />,
                bg: "from-green-500 to-emerald-400",
                title: "Expert Cleaning",
                desc: "Thorough cleaning using premium products and equipment.",
                step: "03"
              },
              {
                icon: <HandCoins className="h-8 w-8 text-white" />,
                bg: "from-orange-500 to-yellow-400",
                title: "Enjoy & Pay",
                desc: "Pay securely online or offline with complete satisfaction.",
                step: "04"
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: i * 0.2 }}
                className="relative z-10 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌟 WHY CHOOSE US SECTION */}
      <WhyChooseUsSection />

      {/* 💬 FAQ SECTION */}
      <FAQSection />

      {/* 🌟 TESTIMONIAL SECTION */}
      <TestimonialSection />

      {/* 🧼 CTA SECTION */}
      <motion.section
        className="relative py-20 text-center text-white overflow-hidden"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6 }}
      >
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="h-10 w-10 text-blue-600" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the difference of professional cleaning. Book now and get 20% off your first service!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              onClick={() => navigate("/contact")}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px -10px rgba(255,255,0,0.3)" 
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-800 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3"
            >
              <Zap className="h-6 w-6" />
              Book Your Cleaning Now
            </motion.button>
            
            <motion.button
              onClick={() => navigate("/plans")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-6 py-4 rounded-full font-semibold transition-all backdrop-blur-sm hover:bg-white/10"
            >
              View All Plans
            </motion.button>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-blue-200 mt-6 flex items-center justify-center gap-2"
          >
            <Shield className="h-4 w-4" />
            Secure booking • 24/7 customer support • 100% satisfaction guaranteed
          </motion.p>
        </div>
      </motion.section>
    </div>
  );
};

export default HouseKeeping;