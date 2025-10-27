import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async"; // ✅ SEO + OG Meta support

// --- Button Component ---
const Button = ({ children, onClick, variant = "default", size = "md", className = "" }) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none rounded-lg font-sans";
  const variants = {
    default: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8]",
    hero: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8] shadow-md",
  };
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

// --- Animated Background Helper ---
const AnimatedBackground = ({ backgroundImage, imageFit = "cover" }) => (
  <motion.div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: imageFit,
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      imageRendering: "crisp-edges",
    }}
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  />
);

// --- Main MultiHero Component ---
export default function MultiHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [<SlideOne key={0} />, <SlideTwo key={1} />, <SlideThree key={2} />];

  // Auto-slide every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden font-sans">

      {/* ✅ SEO + OG + WhatsApp Meta Tags */}
      <Helmet>
        {/* --- Basic Meta --- */}
        <title>SpacesWala – Find Your Dream Property</title>
        <meta
          name="description"
          content="SpacesWala helps you find your dream property. Browse residential and commercial properties with verified listings."
        />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />

        {/* --- Open Graph Meta (WhatsApp / Facebook / LinkedIn) --- */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="SpacesWala – Find Your Dream Property" />
        <meta
          property="og:description"
          content="Find verified residential and commercial properties with SpacesWala – India’s trusted real estate platform."
        />
        <meta property="og:url" content="https://www.spaceswala.com/" />
        <meta
          property="og:image"
          content="https://i.pinimg.com/1200x/2f/72/74/2f72745e0317f48ca420041d41bdc4e8.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="SpacesWala Real Estate" />

        {/* --- Twitter Meta --- */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SpacesWala – Find Your Dream Property" />
        <meta
          name="twitter:description"
          content="Find residential and commercial spaces with SpacesWala. Verified listings, best prices, and easy search."
        />
        <meta
          name="twitter:image"
          content="https://i.pinimg.com/1200x/2f/72/74/2f72745e0317f48ca420041d41bdc4e8.jpg"
        />
      </Helmet>

      <AnimatePresence>
        {slides.map((slide, index) =>
          activeSlide === index ? (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              {slide}
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Circle Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${
              activeSlide === index ? "bg-white" : "bg-transparent opacity-50 hover:opacity-75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// --- Slide 1 ---
const SlideOne = () => {
  const bgImage = "https://i.pinimg.com/1200x/2f/72/74/2f72745e0317f48ca420041d41bdc4e8.jpg";
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={bgImage} />
      <div className="absolute inset-0 bg-black/50" />
      <motion.div
        className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white drop-shadow-lg leading-snug text-center">
          Find Your <span className="block mt-2 tracking-wide font-normal">Dream Property</span>
          <span className="block mt-4 text-[#3BAFDA] bg-white/20 px-3 py-1 rounded-lg shadow-sm font-normal">
            SpacesWala
          </span>
        </h1>
        <motion.div
          className="w-full max-w-2xl flex gap-2 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <input
            type="text"
            placeholder="Search properties..."
            className="flex-1 px-4 py-3 rounded-l-lg border border-gray-200 bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#3BAFDA] font-normal"
          />
          <button className="px-6 py-3 bg-[#3BAFDA] text-white rounded-r-lg font-semibold hover:bg-[#2E9CC8] transition-all duration-300">
            Search
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// --- Slide 2 ---
const SlideTwo = () => {
  const bgImage = "https://i.pinimg.com/1200x/ae/3e/57/ae3e57a041999e2467feb4e0e6c22ffe.jpg";
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={bgImage} />
      <div className="absolute inset-0 bg-black/50" />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-10 max-w-3xl text-white space-y-6 px-6"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight drop-shadow-xl">
          Unlock Your <span className="text-[#3BAFDA]">Commercial</span> Potential
        </h2>
        <p className="text-xl md:text-2xl font-normal leading-relaxed">
          Secure high-performing assets, from office spaces to retail hubs. Your path to passive
          income starts here.
        </p>
      </motion.div>
    </section>
  );
};

// --- Slide 3 ---
const SlideThree = () => {
  const bgImage = "https://i.pinimg.com/1200x/fa/09/26/fa0926e1a56aaa1c1d5eb8bb84f3f29f.jpg";
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={bgImage} />
      <div className="absolute inset-0 bg-black/50" />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-10 max-w-3xl text-white space-y-6 px-6"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight drop-shadow-xl">
          Find Your <span className="text-[#3BAFDA]">Perfect</span> Residence
        </h2>
        <p className="text-xl md:text-2xl font-normal leading-relaxed">
          Browse thousands of verified homes, schedule tours, and get approved faster than ever
          before.
        </p>
      </motion.div>
    </section>
  );
};
