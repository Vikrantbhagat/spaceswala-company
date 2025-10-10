import React, { useState } from "react";
import { Home, KeyRound, DollarSign, TrendingUp, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import slideBg from "../../assets/home/slidebg.jpg";
import slide2Bg from "../../assets/home/slide2bg.jpg";
import slide3Bg from "../../assets/home/slide3bg.jpg";
import img1 from "../../assets/home/img1.jpg";

// --- Button Component ---
const Button = ({
  children,
  onClick,
  variant = "default",
  size = "md",
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none rounded-lg font-sans";
  const variants = {
    default: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8]",
    hero: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8] shadow-md",
    professional:
      "border-2 border-[#3BAFDA] text-[#3BAFDA] hover:bg-[#3BAFDA]/10",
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

// --- Main MultiHero Component ---
export default function MultiHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    <SlideOne key={0} />,
    <SlideTwo key={1} />,
    <SlideThree key={2} />,
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden font-sans">
      <AnimatePresence>
        {slides.map((slide, index) =>
          activeSlide === index ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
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
              activeSlide === index
                ? "bg-white"
                : "bg-transparent opacity-50 hover:opacity-75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// --- Slide 1 ---
const SlideOne = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("buy");
  const tabs = [
    { key: "buy", label: "Buy" },
    { key: "rent", label: "Rent" },
    { key: "sell", label: "Sell" },
    { key: "investment", label: "invest" },
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden font-sans">
      <div className="absolute inset-0 z-0">
        <img
          src={slideBg}
          alt="Slide 1 Background"
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center gap-6"
      >
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-lg leading-snug font-sans text-center"
        >
          Find Your{" "}
          <span className="block mt-2 tracking-wide">Dream Property</span>
          <span className="block mt-4 text-[#3BAFDA] bg-white/20 px-3 py-1 rounded-lg shadow-sm font-sans">
            SpacesWala
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white/90 text-base md:text-lg max-w-2xl leading-relaxed mt-2 font-sans text-center"
        >
          The trusted platform to{" "}
          <span className="font-semibold text-[#3BAFDA]">Buy</span>,{" "}
          <span className="font-semibold text-[#3BAFDA]">Rent</span>,{" "}
          <span className="font-semibold text-[#3BAFDA]">Sell</span> or{" "}
          <span className="font-semibold text-[#3BAFDA]">Invest</span> in
          premium properties effortlessly.
        </motion.p>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex gap-4 bg-white/20 rounded-full p-1 mt-4 font-sans"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-white text-[#3BAFDA] shadow-md scale-105"
                  : "text-white hover:bg-white/30"
              } font-sans`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Search Bar */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex w-full bg-white rounded-full overflow-hidden shadow-lg max-w-md mt-4 border border-[#3BAFDA]/30 font-sans"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search properties to ${activeTab}...`}
            className="flex-1 px-5 py-3 text-[#0A1931] placeholder:text-[#3BAFDA]/70 focus:outline-none text-sm rounded-l-full font-sans"
          />
          <Button
            variant="hero"
            size="md"
            className="rounded-r-full flex items-center justify-center gap-2 font-sans"
          >
            <Search className="w-5 h-5" /> Search
          </Button>
        </motion.div> */}
      </motion.div>
    </section>
  );
};

// --- Slide 2 ---
const mainBlue = "#3BAFDA";
const darkText = "#0A1931";

const SlideTwo = () => {
  return (
    <section className="relative w-full h-full flex items-center overflow-hidden text-left px-6 font-sans">
      <div className="absolute inset-0 z-0">
        <img
          src={slide2Bg}
          alt="Slide 2 Background"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(45deg, ${darkText}C0 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col lg:flex-row items-start gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 max-w-xl space-y-8 text-white font-sans"
        >
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl font-medium text-white/80 flex items-center gap-2 font-sans"
          >
            <DollarSign className="w-6 h-6 text-[#3BAFDA]" /> Investment Focus
          </motion.p>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight drop-shadow-xl font"
          >
            Unlock Your <span className="text-[#3BAFDA]">Commercial</span>{" "}
            Potential
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl leading-relaxed font-light max-w-lg font-sans"
          >
            Secure high-performing assets, from office spaces to retail hubs.
            Your path to passive income starts here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Button
              variant="hero"
              size="lg"
              className="gap-2 shadow-xl shadow-[#3BAFDA]/40 flex items-center font-sans"
            >
              Start Investing <TrendingUp className="w-5 h-5" />
            </Button>
            <Button
              variant="professional"
              size="lg"
              className="text-white border-white hover:bg-white/20 font-stretch-50%"
            >
              Book a Strategy Call
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
          className="flex-1 w-full lg:w-[700px] h-[550px] mt-16 ml-16 shadow-2xl overflow-hidden"
        >
          <img
            src={img1}
            alt="Featured Property"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

// --- Slide 3 ---
const SlideThree = () => {
  const confidencePoints = [
    { icon: Search, text: "Personalized Search Filters" },
    { icon: Home, text: "Virtual Home Tours" },
    { icon: KeyRound, text: "Instant Pre-Approval" },
  ];

  return (
    <section className="relative w-full h-full flex items-center overflow-hidden text-left px-6 font-sans">
      <div className="absolute inset-0 z-0">
        <img
          src={slide3Bg}
          alt="Slide 3 Background"
          className="w-full h-full object-cover brightness-[0.4]"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(225deg, ${darkText}C0 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col lg:flex-row items-center lg:items-start gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 max-w-xl space-y-8 text-white font-sans"
        >
          <p className="text-xl font-medium text-white/80 flex items-center gap-2 font-sans">
            <Home className="w-6 h-6 text-[#3BAFDA]" /> Residential Focus
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight drop-shadow-xl font-sans">
            Find Your <span className="text-[#3BAFDA]">Perfect</span> Residence
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed font-light max-w-lg font-sans">
            Browse thousands of verified homes, schedule tours, and get approved
            faster than ever before.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              variant="hero"
              size="lg"
              className="gap-2 shadow-xl shadow-[#3BAFDA]/40 font-sans"
            >
              Start Home Search <Search className="w-5 h-5" />
            </Button>
            <Button
              variant="professional"
              size="lg"
              className="text-white border-white hover:bg-white/20 font-sans"
            >
              Book a Viewing
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-full max-w-sm lg:mt-20 p-8 bg-white/95 rounded-2xl shadow-2xl space-y-6 font-sans"
          style={{ borderLeft: `6px solid ${mainBlue}` }}
        >
          <h3 className="text-2xl font-bold text-[#0A1931] border-b pb-3 font-sans">
            Search with Confidence
          </h3>
          <ul className="space-y-4 font-sans">
            {confidencePoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={index} className="flex items-start gap-4 font-sans">
                  <Icon className="w-5 h-5 flex-shrink-0 mt-1 text-[#3BAFDA]" />
                  <span className="text-base text-[#0A1931]/90 font-medium font-sans">
                    {item.text}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="pt-4 text-center font-sans">
            <Button variant="hero" size="md">
              View Buying Guide
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
