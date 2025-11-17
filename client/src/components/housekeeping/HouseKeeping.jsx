// client/src/components/housekeeping/HouseKeeping.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion"; // ✅ FIXED (required for motion.div)

import housekeepingData from "./HouseKeepingData";
import HousekeepingPlans from "./HousekeepingPlans";
import FAQSection from "./FAQSection";
import TestimonialSection from "./TestimonialSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

/* Hero Images */
const HERO_IMAGES = {
  small1:
    "https://loveincorporated.blob.core.windows.net/contentimages/gallery/bd1025af-e29c-4fcf-b409-16446a83f607-dubai1-sothebys.jpg",
  small2:
    "https://88designbox.com/upload/2016/05/11/white-luxury-penthouse-01.jpg",
  large:
    "https://i.pinimg.com/1200x/44/90/a1/4490a1fbbc960ad9e64c3967c7545fed.jpg",
};

/* Circular Cleaning Services */
const circularCleaningServices = [
  {
    name: "Regular Home",
    image: housekeepingData[0]?.image || HERO_IMAGES.small1,
    href: `/housekeeping/${housekeepingData[0]?.id || 1}`,
  },
  {
    name: "Floor Cleaning",
    image: housekeepingData[1]?.image || HERO_IMAGES.small2,
    href: `/housekeeping/${housekeepingData[1]?.id || 2}`,
  },
  {
    name: "Sofa Cleaning",
    image: housekeepingData[3]?.image || HERO_IMAGES.large,
    href: `/housekeeping/${housekeepingData[3]?.id || 3}`,
  },
  {
    name: "Carpet Cleaning",
    image: housekeepingData[4]?.image || HERO_IMAGES.small1,
    href: `/housekeeping/${housekeepingData[4]?.id || 4}`,
  },
  {
    name: "Bathroom Deep",
    image: housekeepingData[5]?.image || HERO_IMAGES.small2,
    href: `/housekeeping/${housekeepingData[5]?.id || 5}`,
  },
];

/* Popular services */
const popularServicesData = [
  {
    name: "Packers & Movers",
    img: "https://i.pinimg.com/736x/cd/43/da/cd43da61b7fefa1f7adf3fde3f510a7d.jpg",
    rating: 4.8,
    path: "/packersmovers",
  },
  {
    name: "Home Painting",
    img: "https://i.pinimg.com/1200x/bf/60/4f/bf604fa0b003445472ab8bf9388980d5.jpg",
    rating: 4.9,
    path: "/services/painting",
  },
  {
    name: "Home Renovation",
    img: "https://i.pinimg.com/1200x/fc/c2/6d/fcc26d313e54cfbba84011fe28f11da0.jpg",
    rating: 4.2,
    path: "/services/renovation",
  },
  {
    name: "Wall Panelling",
    img: "https://i.pinimg.com/736x/9a/ae/37/9aae37139f61e409abfb0a5e25ceadea.jpg",
    rating: 4.6,
    path: "/services/panelling",
  },
];

export default function HouseKeeping() {
  const navigate = useNavigate();

  // Mouse tilt animation
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 10,
      y: (e.clientY / window.innerHeight - 0.5) * 10,
    });
  };

  return (
    <div className="font-sans bg-white text-black min-h-screen">

      {/* ========================================================= */}
      {/* ===================== HERO SECTION ======================= */}
      {/* ========================================================= */}
      <section
        className="relative overflow-hidden pb-10 text-white bg-[#030716]"
        onMouseMove={handleMouseMove}
      >
        <style>{`
          @keyframes gentleFloat {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }

          @keyframes slowSpin {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(360deg); }
          }

          .hero-anim {
            animation: gentleFloat 4.5s ease-in-out infinite,
                       slowSpin 18s linear infinite;
            transition: transform 0.5s ease;
            transform-style: preserve-3d;
          }

          .hero-hover:hover {
            transform: scale(1.07) rotateX(4deg) rotateY(-4deg);
            transition: 0.6s ease;
          }
        `}</style>

        {/* Background gradient */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1200px 700px at 10% 5%, rgba(8,50,80,0.35), transparent 70%), linear-gradient(180deg,#041625 0%, #02030a 85%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT SIDE TEXT */}
          <div>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 text-white/80 border border-white/10 px-3 py-1 rounded-full hover:bg-white/10 transition mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <h1 className="text-5xl sm:text-6xl font-light leading-tight">
              Professional Home & <br />
              <span className="font-semibold text-blue-300">
                Office Cleaning Services
              </span>
            </h1>

            <p className="mt-5 text-gray-300 max-w-xl leading-relaxed text-lg">
              Experience spotless perfection with Spaceswala Housekeeping —
              from deep cleaning and sanitization to complete home care.
              Our experts make your space shine, smell fresh, and feel like new.
            </p>
          </div>

          {/* RIGHT SIDE HERO IMAGES */}
          <div>
            {/* Top row */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="hero-anim hero-hover rounded-2xl overflow-hidden"
                style={{
                  transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
                }}
              >
                <img
                  src={HERO_IMAGES.small1}
                  className="w-full h-48 md:h-52 object-cover"
                />
              </div>

              <div
                className="hero-anim hero-hover rounded-2xl overflow-hidden"
                style={{
                  transform: `rotateY(${mousePos.x / 1.5}deg) rotateX(${mousePos.y / 1.5}deg)`,
                }}
              >
                <img
                  src={HERO_IMAGES.small2}
                  className="w-full h-48 md:h-52 object-cover"
                />
              </div>
            </div>

            {/* Bottom big image */}
            <div
              className="hero-anim hero-hover mt-5 rounded-3xl overflow-hidden"
              style={{
                transform: `rotateY(${mousePos.x / 2}deg) rotateX(${mousePos.y / 2}deg)`,
              }}
            >
              <img
                src={HERO_IMAGES.large}
                className="w-full h-64 md:h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* ===================== MAIN CONTENT ====================== */}
      {/* ========================================================= */}
      <main className="bg-white text-black">

        {/* HOME CLEANING SERVICES */}
        <section className="max-w-7xl mx-auto px-6 py-12 text-center">
          <h2 className="text-3xl font-semibold mb-8">
            Home Cleaning Services
          </h2>

          <div className="flex flex-wrap justify-center gap-10">
            {circularCleaningServices.map((s, idx) => (
              <a key={idx} href={s.href} className="w-28 text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-2 border shadow-lg hover:scale-110 transition">
                  <img src={s.image} className="w-full h-full object-cover" />
                </div>
                <div className="text-sm font-medium">{s.name}</div>
              </a>
            ))}
          </div>
        </section>

        <hr className="border-gray-200 max-w-7xl mx-auto" />

        {/* POPULAR SERVICES */}
        <section className="max-w-7xl mx-auto px-6 py-10">
          <h3 className="text-2xl font-semibold mb-6">Popular Services</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {popularServicesData.map((svc, idx) => (
              <div
                key={idx}
                className="relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
                onClick={() => navigate(svc.path)}
              >
                <img
                  src={svc.img}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end text-white">
                  <div className="font-semibold">{svc.name}</div>
                  <div className="mt-2 bg-white/20 px-2 py-1 rounded-full inline-flex items-center text-xs">
                    ⭐ {svc.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-gray-200 max-w-7xl mx-auto" />

        {/* MODERN ANIMATED HOUSEKEEPING CARDS */}
        <section className="max-w-7xl mx-auto px-6 py-14">
          <h3 className="text-4xl font-bold mb-10 text-gray-900 tracking-tight">
            Explore Our Housekeeping Options
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {housekeepingData.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-2xl overflow-hidden shadow-lg bg-white backdrop-blur-lg border border-gray-200 hover:shadow-2xl group transition-all"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-all duration-700 ease-out"
                  />

                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow">
                      {service.type}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur-xl text-white px-2 py-1 rounded-full text-xs shadow-lg">
                    ⭐ {service.rating} / 5
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-all">
                    {service.title}
                  </h4>

                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Price + CTA */}
                  <div className="flex justify-between items-center mt-6 pt-5 border-t border-gray-200">
                    <div>
                      <div className="text-2xl font-extrabold text-blue-600">
                        ₹{service.price}
                      </div>
                      <div className="text-xs text-gray-500">per session</div>
                    </div>

                    <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                      Book Now
                    </button>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-blue-400 transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXTRA SECTIONS */}
        <section className="max-w-7xl mx-auto px-6 py-10">
          <HousekeepingPlans />
        </section>

        <section className="max-w-7xl mx-auto px-6 py-10">
          <WhyChooseUsSection />
        </section>

        <section className="max-w-7xl mx-auto px-6 py-10">
          <FAQSection />
        </section>

        <section className="max-w-7xl mx-auto px-6 py-10">
          <TestimonialSection />
        </section>
      </main>
    </div>
  );
}
