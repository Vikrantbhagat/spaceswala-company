// client/src/components/housekeeping/HouseKeeping.jsx
import React, { useEffect, useState } from "react";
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

import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";
import FAQSection from "./FAQSection";
import TestimonialSection from "./TestimonialSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

// ===================== Animation Config =====================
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

// =============================================================
const HouseKeeping = () => {
  const navigate = useNavigate();

  // 🧹 Hero Slider Images & Backgrounds
  const images = [
    "https://easy-peasy.ai/cdn-cgi/image/quality=95,format=auto,width=800/https://media.easy-peasy.ai/27feb2bb-aeb4-4a83-9fb6-8f3f2a15885e/e7ba74a5-e5ff-4157-a105-292790bae1bb.png",
    "https://5.imimg.com/data5/SELLER/Default/2022/11/WM/HI/FQ/15518016/office-housekeeping-services-500x500.jpg",
    "https://media.istockphoto.com/id/1417833200/photo/happy-professional-cleaners-cleaning-a-bathroom-at-an-apartment.jpg?s=612x612&w=0&k=20&c=98suJNqwaQnlzReilcdcfGDz_G7QNGUmha2Gm-6Yzug=",
    "https://media.istockphoto.com/id/870219332/photo/cleaning-lady-with-a-bucket-and-cleaning-products.jpg?s=612x612&w=0&k=20&c=yJEWJWM0BNd4u0VZHA6rL11P1jrK78zWN2dBqoLaNZ0=",
    "https://media.istockphoto.com/id/590277932/photo/nothing-is-better-than-team-work.jpg?s=612x612&w=0&k=20&c=ZU5PmR6RXaTp4PgwfUTmOuTJw00gLQ8PRGUQGRSzwbE=",
  ];

  const backgrounds = [
    "radial-gradient(50% 50% at 50% 50%, #D4F3E4 0%, #75C9B7 90%)",
    "radial-gradient(50% 50% at 50% 50%, #FFF7D1 0%, #FFD56B 100%)",
    "radial-gradient(50% 50% at 50% 50%, #E2E6F3 0%, #8CA6DB 100%)",
    "radial-gradient(50% 50% at 50% 50%, #FFE2E2 0%, #FF8C8C 100%)",
    "radial-gradient(50% 50% at 50% 50%, #D9F7FA 0%, #66D1D1 100%)",
  ];

  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const getClassName = (index) => {
    if (index === imageIndex) return "active";
    if (index === (imageIndex + 1) % images.length) return "next";
    if (index === (imageIndex - 1 + images.length) % images.length)
      return "previous";
    return "inactive";
  };

  // Navigation handlers
  const handleCardClick = (id) => navigate(`/housekeeping/${id}`);
  const handlePopularServiceClick = (path) => navigate(path);

  const circularCleaningServices = [
    { name: "Regular Home", image: housekeepingData[0].image, href: `/housekeeping/${housekeepingData[0].id}` },
    { name: "Floor Cleaning", image: housekeepingData[1].image, href: `/housekeeping/${housekeepingData[1].id}` },
    { name: "Sofa Cleaning", image: housekeepingData[3].image, href: `/housekeeping/${housekeepingData[3].id}` },
    { name: "Carpet Cleaning", image: housekeepingData[4].image, href: `/housekeeping/${housekeepingData[4].id}` },
    { name: "Bathroom Deep", image: housekeepingData[5].image, href: `/housekeeping/${housekeepingData[5].id}` },
  ];

  const popularServicesData = [
    { name: "Packers & Movers", img: "https://i.pinimg.com/736x/cd/43/da/cd43da61b7fefa1f7adf3fde3f510a7d.jpg", rating: 4.8, path: "/packersmovers" },
    { name: "Home Painting", img: "https://i.pinimg.com/1200x/bf/60/4f/bf604fa0b003445472ab8bf9388980d5.jpg", rating: 4.9, path: "/services/painting" },
    { name: "Home Renovation", img: "https://i.pinimg.com/1200x/fc/c2/6d/fcc26d313e54cfbba84011fe28f11da0.jpg", rating: 4.2, path: "/services/renovation" },
    { name: "Wall Panelling", img: "https://i.pinimg.com/736x/9a/ae/37/9aae37139f61e409abfb0a5e25ceadea.jpg", rating: 4.6, path: "/services/panelling" },
  ];

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* 🧽 HERO SECTION */}
      <section
        className="slider-main relative flex items-center justify-between min-h-[90vh] overflow-hidden"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Backgrounds */}
        <div id="backgrounds" className="absolute inset-0 -z-10 transition-all duration-1000">
          {backgrounds.map((bg, i) => (
            <div
              key={i}
              className="absolute inset-0 transition-opacity duration-2000 ease-in-out"
              style={{
                background: bg,
                opacity: i === imageIndex ? 1 : 0,
              }}
            ></div>
          ))}
        </div>

        {/* Left Content */}
        <div className="container px-6 md:w-1/2 z-10">
          <div className="logo mb-6">
            <motion.button
              onClick={() => navigate("/")}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-white border border-white rounded-full px-4 py-2 hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm sm:text-base">Back to Home</span>
            </motion.button>
          </div>

          <div className="slider-content text-white max-w-xl mx-auto md:mx-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal leading-tight mb-4">
              Professional Home & Office Cleaning Services
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mb-5">
              Experience spotless perfection with <b>Spaceswala Housekeeping</b> — from deep cleaning, sanitization,
              and dust removal to complete home care. Our experts ensure your
              space shines bright, smells fresh, and feels like new.
            </p>
            <h3 className="text-lg sm:text-xl font-semibold mb-6">
              Starting at ₹499 per service
            </h3>

            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <button
                onClick={() => navigate("/book-now")}
                className="bg-white text-gray-800 font-semibold px-6 py-2 sm:py-3 rounded-full hover:bg-gray-100 transition-all text-sm sm:text-base"
              >
                Book Now
              </button>
              <button
                onClick={() => navigate("/contact")}
                className="border-2 border-white text-white px-6 py-2 sm:py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all text-sm sm:text-base"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Right Animated Images */}
        <div className="slider-images relative w-1/2 h-[80vh]">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Housekeeping Tools"
              className={`absolute transition-all duration-[2000ms] ease-in-out ${getClassName(i)}`}
              style={{
                width: "500px",
                height: "auto",
                top: i === imageIndex ? "50%" : "0%",
                left: i === imageIndex ? "0%" : "100%",
                transform:
                  getClassName(i) === "active"
                    ? "translateY(-50%) scale(1)"
                    : getClassName(i) === "next"
                    ? "translate(-50%, -50%) scale(0.3)"
                    : getClassName(i) === "previous"
                    ? "translate(-50%, -50%) scale(0.3)"
                    : "translate(10%, 10%) scale(0.3)",
                filter:
                  getClassName(i) === "active"
                    ? "blur(0px)"
                    : getClassName(i) === "inactive"
                    ? "blur(35px)"
                    : "blur(25px)",
                opacity:
                  getClassName(i) === "active" ||
                  getClassName(i) === "previous" ||
                  getClassName(i) === "next"
                    ? 1
                    : 0,
              }}
            />
          ))}
        </div>
      </section>

      {/* 🔹 Removed Blue Features Banner Section */}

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

      {/* Popular Services Section */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 text-center mb-8">
          Popular Services
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {popularServicesData.map((service, index) => (
            <motion.div
              key={index}
              onClick={() => handlePopularServiceClick(service.path)}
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

      {/* Featured Packages */}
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
              onClick={() => handleCardClick(service.id)}
            >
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

      {/* PLANS SECTION */}
      <HousekeepingPlans />

      {/* WHY CHOOSE US */}
      <WhyChooseUsSection />

      {/* FAQ SECTION */}
      <FAQSection />

      {/* TESTIMONIALS */}
      <TestimonialSection />
    </div>
  );
};

export default HouseKeeping;
