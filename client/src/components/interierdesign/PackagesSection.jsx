import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Crown,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Zap,
  ArrowLeft,
} from "lucide-react";

// --- PACKAGE DATA ---
const packages = [
  {
    id: 1,
    title: "Essential Tier",
    price: "₹1.5L – ₹3L",
    icon: ShieldCheck,
    gradient: "from-blue-500 to-sky-400",
    shadow: "shadow-blue-500/30",
    features: [
      "2BHK Standard Interior",
      "Basic Material Selection",
      "2 Layout Options",
      "Wardrobe + TV Unit",
      "LED Panel Ceiling (Living)",
      "Standard Fixtures & Fittings",
    ],
  },
  {
    id: 2,
    title: "Signature System",
    price: "₹3L – ₹6L",
    icon: TrendingUp,
    gradient: "from-teal-500 to-emerald-400",
    shadow: "shadow-emerald-500/30",
    features: [
      "Premium Laminates & Finishes",
      "5+ 3D Concepts & Revisions",
      "Modular Kitchen (Custom)",
      "Premium Lighting Setup",
      "False Ceiling (Full Home)",
      "Dedicated Project Designer",
    ],
    popular: true,
  },
  {
    id: 4,
    title: "Executive Pro",
    price: "₹4L – ₹8L",
    icon: Zap,
    gradient: "from-indigo-500 to-purple-400",
    shadow: "shadow-purple-500/30",
    features: [
      "Dedicated Senior Designer",
      "Priority Project Scheduling",
      "Full Automation Integration Ready",
      "Imported Hardware Upgrades",
      "Advanced Lighting Controls",
      "White Glove Installation Service",
    ],
  },
  {
    id: 3,
    title: "Elysian Luxury",
    price: "₹6L – ₹12L+",
    icon: Crown,
    gradient: "from-amber-500 to-yellow-400",
    shadow: "shadow-amber-500/30",
    features: [
      "High-End Veneers & Imported Finishes",
      "Personalized Material Sourcing",
      "Luxury Modular Kitchen",
      "Walk-in Wardrobe Design",
      "Smart Home Automation Options",
      "Full Premium 3D + VR Tour",
    ],
  },
];

// --- ANIMATIONS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// --- HERO SECTION ---
const HeroSection = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    className="relative pt-40 pb-52 overflow-hidden border-b border-gray-200"
  >
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/b4/14/a6/b414a6a24b1d6a857803f51b279fda59.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
    </div>

    <div className="max-w-7xl mx-auto px-6 text-center relative z-10 text-white">
      <motion.p
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        className="text-lg font-light uppercase tracking-widest text-sky-300 mb-4"
      >
        PROFESSIONAL DESIGN SOLUTIONS
      </motion.p>

      <motion.h1
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
        className="text-7xl md:text-8xl font-light leading-tight mb-8"
      >
        <span className="text-white">
          The <span className="font-medium text-sky-400">Premium</span> Standard
        </span>
        <br />
        <span className="text-gray-300">for Interior Systems</span>
      </motion.h1>
    </div>
  </motion.div>
);

// --- PRICING SECTION ---
const PricingPackagesSection = () => {
  const unifiedButtonClass =
    "bg-teal-500 hover:bg-teal-600 text-white shadow-lg shadow-teal-500/50 transition-all duration-300 ease-in-out";

  return (
    <div className="py-20 md:py-28 font-sans">
      <div className="w-full max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 text-gray-900"
        >
          <h1 className="text-sm font-light uppercase tracking-widest text-gray-500 mb-2">
            SELECT YOUR INTERIOR PACKAGE
          </h1>

          <h2 className="text-4xl md:text-5xl font-light leading-tight text-gray-800">
            Find the <span className="font-medium text-teal-500">Right Fit</span>{" "}
            for Your Project
          </h2>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
        >
          {packages.map((pkg) => {
            const IconComponent = pkg.icon;

            const highlightClass = pkg.popular
              ? "border-4 border-teal-500 shadow-xl shadow-teal-400/50"
              : "border border-gray-100";

            const cardBg = pkg.popular ? "bg-teal-50" : "bg-white";

            return (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                whileHover={{
                  y: -12,
                  boxShadow: "0 20px 40px -8px rgba(0,0,0,0.15)",
                  transition: { duration: 0.3 },
                }}
                className={`relative ${cardBg} rounded-xl shadow-2xl 
                  flex flex-col p-6 h-full transition duration-300
                  ${highlightClass} w-full max-w-[280px] mx-auto`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 
                    bg-gradient-to-r from-teal-500 to-emerald-400 text-white text-sm font-medium 
                    px-5 py-2 rounded-full shadow-xl ring-4 ring-white z-20 whitespace-nowrap">
                    <TrendingUp className="inline w-4 h-4 mr-2 mb-0.5" />
                    EDITOR'S CHOICE
                  </div>
                )}

                {/* ICON + TITLE */}
                <div className="flex flex-col items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100/70 flex items-center justify-center mb-3">
                    <IconComponent className="w-6 h-6 text-teal-500" />
                  </div>
                  <h3 className="text-2xl font-medium text-gray-800">
                    {pkg.title}
                  </h3>
                </div>

                {/* FEATURES */}
                <ul className="space-y-3 flex-grow mb-4">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-teal-400 mt-0.5" />
                      <span className="text-sm font-light">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* PRICE */}
                <div className="pt-4 border-t border-gray-100 mb-4">
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    Estimated Cost Range (INR)
                  </p>
                  <p className="text-3xl font-extrabold text-teal-600">
                    {pkg.price}
                  </p>
                </div>

                {/* BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-medium text-lg 
                    ${unifiedButtonClass}
                    flex items-center justify-center border-2 border-transparent`}
                >
                  Start Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

// --- MAIN APP ---
const App = () => {
  return (
    <div className="bg-gradient-to-b from-slate-100 via-teal-50 to-white font-sans min-h-screen relative">

      {/* ✅ UPDATED BACK BUTTON (smaller + lower on mobile) */}
      <button
        onClick={() => window.history.back()}
        className="
          absolute 
          top-24 left-6                /* Lower on mobile */
          sm:top-20 sm:left-6          /* Desktop original */
          bg-white/80 backdrop-blur-md 
          border border-gray-200 
          text-gray-700
          px-2 py-1                    /* Smaller mobile padding */
          sm:px-3 sm:py-1.5            /* Normal desktop padding */
          rounded-lg 
          flex items-center gap-1
          text-[10px]                  /* Smaller mobile text */
          sm:text-sm                   /* Normal desktop text */
          shadow-md 
          hover:bg-white 
          transition-all z-50
        "
      >
        <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" /> 
      </button>

      <HeroSection />
      <PricingPackagesSection />
    </div>
  );
};

export default App;
