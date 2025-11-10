// src/components/HouseKeeping.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Star,
  Heart,
  Target,
  Home,
  Zap,
  Hand,
  Sparkles,
} from "lucide-react";

// Assuming these external components exist
import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";
import FAQSection from "./FAQSection";
import TestimonialSection from "./TestimonialSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
// NOTE: PackersMoversDetails is rendered by the router, not imported here.
// import PackersMoversDetails from "./PackersMoversDetails"; 

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const containerStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const HouseKeeping = () => {
  const navigate = useNavigate();

  // 1. Handler for Featured Packages (Housekeeping detail pages: /housekeeping/:id)
  const handleCardClick = (id) => navigate(`/housekeeping/${id}`);

  // 2. Handler for Popular Services (Packers & Movers page: /packersmovers)
  const handlePopularServiceClick = (path) => navigate(path);

  // Data for the "Home Cleaning Services" circular icons
  const circularCleaningServices = [
    { name: "Regular Home", image: housekeepingData[0].image, href: `/housekeeping/${housekeepingData[0].id}` },
    { name: "Floor Cleaning", image: housekeepingData[1].image, href: `/housekeeping/${housekeepingData[1].id}` },
    { name: "Sofa Cleaning", image: housekeepingData[3].image, href: `/housekeeping/${housekeepingData[3].id}` },
    { name: "Carpet Cleaning", image: housekeepingData[4].image, href: `/housekeeping/${housekeepingData[4].id}` },
    { name: "Bathroom Deep", image: housekeepingData[5].image, href: `/housekeeping/${housekeepingData[5].id}` },
  ];

  // Placeholder data for "Popular Services" - now using 'path' for navigation
  const popularServicesData = [
    { name: "Packers & Movers", img: "https://i.pinimg.com/736x/cd/43/da/cd43da61b7fefa1f7adf3fde3f510a7d.jpg", rating: 4.8, path: "/packersmovers" },
    { name: "Home Painting", img: "https://i.pinimg.com/1200x/bf/60/4f/bf604fa0b003445472ab8bf9388980d5.jpg", rating: 4.9, path: "/services/painting" },
    { name: "Home Renovation", img: "https://i.pinimg.com/1200x/fc/c2/6d/fcc26d313e54cfbba84011fe28f11da0.jpg", rating: 4.2, path: "/services/renovation" },
    { name: "Wall Panelling", img: "https://i.pinimg.com/736x/9a/ae/37/9aae37139f61e409abfb0a5e25ceadea.jpg", rating: 4.6, path: "/services/panelling" },
  ];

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
              { icon: <Zap className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Quick & Efficient" },
              { icon: <Hand className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Verified Professionals" },
              { icon: <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Spotless Cleaning" },
              { icon: <Home className="h-5 w-5 sm:h-6 sm:w-6" />, text: "Customized Plans" },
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

      {/* NEW: Home Cleaning Services Section (Circular Icons) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 text-center mb-8">
          Home Cleaning Services
        </h2>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {circularCleaningServices.map((service, index) => (
            <motion.a
              key={index}
              href={service.href}
              className="flex flex-col items-center group"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-600 transition duration-300 shadow-md">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                  loading="lazy"
                />
              </div>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 font-medium group-hover:text-blue-600 transition duration-300 text-center">
                {service.name}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      <div className="border-t border-gray-200 my-8 max-w-7xl mx-auto"></div> {/* Divider */}

      {/* NEW: Popular Services Section (Cards) - Navigation applied using onClick */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 text-center mb-8">
          Popular Services
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {popularServicesData.map((service, index) => (
            <motion.div
              key={index}
              onClick={() => handlePopularServiceClick(service.path)} // 👈 Uses navigation handler
              className="relative block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 cursor-pointer"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <img
                src={service.img}
                alt={service.name}
                className="w-full h-40 md:h-52 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end">
                <span className="text-white text-base font-semibold">
                  {service.name}
                </span>
                <div className="mt-1 flex items-center bg-black/50 w-fit px-2 py-0.5 rounded-full text-white text-xs">
                  <Star className="w-3 h-3 text-yellow-400 mr-1" fill="currentColor" />
                  {service.rating}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🧹 FEATURED PACKAGES GRID (Original Service Cards) - Uses handleCardClick for details */}
      <section
        id="packages"
        className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto"
      >
        <motion.div
          className="text-center mb-8 sm:mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full mb-4 mx-auto">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600 font-light text-xs sm:text-sm">
              OUR FEATURED PACKAGES
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">
            Explore Our <span className="text-blue-600">Housekeeping</span> Options
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
            Choose from our carefully curated cleaning packages designed to meet
            every need and budget.
          </p>
        </motion.div>

        {/* Service Cards (from housekeepingData) */}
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
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 cursor-pointer relative group shadow-md"
              onClick={() => handleCardClick(service.id)} // 👈 Navigation to housekeeping details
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
                  {service.type}
                </div>
              </motion.div>

              {/* 🧾 Content */}
              <div className="p-4 sm:p-5 space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <Heart className="h-4 w-4 text-gray-400 hover:text-red-500 transition-colors cursor-pointer" />
                </div>

                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                  {service.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm pt-2">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="h-3.5 w-3.5 text-blue-500" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Zap className="h-3.5 w-3.5 text-blue-500" />
                    <span>Quick Service</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-3">
                  <div>
                    <p className="text-lg sm:text-xl font-bold text-blue-600">
                      ₹{service.price}
                    </p>
                    <p className="text-gray-500 text-xs">per session</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-1 shadow-md hover:from-blue-600 hover:to-cyan-500 transition duration-300"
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