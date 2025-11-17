// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Helmet } from "react-helmet-async";

// // ✅ Import Local Images (adjust path based on your folder)
// import slide1 from "../../assets/home/slide1.jpg";
// import slide2 from "../../assets/home/slide2.jpg";
// import slide3 from "../../assets/home/slide3.jpg";

// // --- Reusable Button ---
// const Button = ({ children, onClick, variant = "default", size = "md", className = "" }) => {
//   const baseStyles =
//     "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none rounded-lg font-sans";
//   const variants = {
//     default: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8]",
//     hero: "bg-[#3BAFDA] text-white hover:bg-[#2E9CC8] shadow-md",
//   };
//   const sizes = {
//     sm: "px-3 py-2 text-sm",
//     md: "px-5 py-2.5 text-sm",
//     lg: "px-6 py-3 text-base",
//   };
//   return (
//     <motion.button
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.97 }}
//       onClick={onClick}
//       className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
//     >
//       {children}
//     </motion.button>
//   );
// };

// // --- Animated Background ---
// const AnimatedBackground = ({ backgroundImage, imageFit = "cover" }) => (
//   <motion.div
//     className="absolute inset-0 z-0"
//     style={{
//       backgroundImage: `url(${backgroundImage})`,
//       backgroundSize: imageFit,
//       backgroundPosition: "center",
//       backgroundRepeat: "no-repeat",
//     }}
//     animate={{ scale: [1, 1.1, 1] }}
//     transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//   />
// );

// // --- Main MultiHero Component ---
// export default function MultiHero() {
//   const [activeSlide, setActiveSlide] = useState(0);

//   const slides = [<SlideOne key={0} />, <SlideTwo key={1} />, <SlideThree key={2} />];

//   // Auto slide every 7 seconds
//   // useEffect(() => {
//   //   const interval = setInterval(() => {
//   //     setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//   //   }, 7000);
//   //   return () => clearInterval(interval);
//   // }, [slides.length]);

//   return (
//     <div className="relative w-full min-h-screen overflow-hidden font-sans">
//       {/* ✅ SEO + OG + Twitter + WhatsApp Meta Tags */}
//       <Helmet>
//         <title>SpacesWala | Find Your Dream Property</title>
//         <meta
//           name="description"
//           content="Find your dream property with SpacesWala. Explore verified residential and commercial listings with ease and security."
//         />
//         <link rel="icon" href="/favicon.ico" type="image/x-icon" />

//         {/* --- Open Graph Meta --- */}
//         <meta property="og:type" content="website" />
//         <meta property="og:site_name" content="SpacesWala" />
//         <meta property="og:title" content="SpacesWala | Find Your Dream Property" />
//         <meta
//           property="og:description"
//           content="Buy, sell, or rent verified residential and commercial properties with SpacesWala – India’s trusted real estate platform."
//         />
//         <meta property="og:url" content="https://usystem.solutions/" />
//         <meta property="og:image" content={slide1} />
//         <meta property="og:image:type" content="image/jpeg" />
//         <meta property="og:image:width" content="1200" />
//         <meta property="og:image:height" content="630" />

//         {/* --- Twitter Meta --- */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:title" content="SpacesWala | Find Your Dream Property" />
//         <meta
//           name="twitter:description"
//           content="Explore verified properties and invest smartly with SpacesWala – your trusted real estate partner."
//         />
//         <meta name="twitter:image" content={slide1} />
//       </Helmet>

//       {/* --- Slide Transition --- */}
//       <AnimatePresence>
//         {slides.map((slide, index) =>
//           activeSlide === index ? (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.8 }}
//               className="absolute inset-0 w-full h-full"
//             >
//               {slide}
//             </motion.div>
//           ) : null
//         )}
//       </AnimatePresence>

//       {/* --- Circle Indicators --- */}
//       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setActiveSlide(index)}
//             className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${activeSlide === index ? "bg-white" : "bg-transparent opacity-50 hover:opacity-75"
//               }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// // --- Slide 1 ---
// const SlideOne = () => {
//   return (
//     <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
//       <AnimatedBackground backgroundImage={slide1} />
//       <div className="absolute inset-0 " />
//       <motion.div
//         className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center gap-6"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.3 }}
//       >
//         <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white drop-shadow-lg leading-snug text-center">
//           Find Your <span className="block mt-2 font-normal">Dream Property</span>
//           <span className="block mt-4 text-[#3BAFDA] bg-white/20 px-3 py-1 rounded-lg shadow-sm font-normal">
//             with SpacesWala
//           </span>
//         </h1>
//         <motion.div
//           className="w-full max-w-2xl flex gap-2 mt-4"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6 }}
//         >
//           <input
//             type="text"
//             placeholder="Search properties..."
//             className="flex-1 px-4 py-3 rounded-l-lg border border-gray-200 bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#3BAFDA] font-normal"
//           />
//           <Button>Search</Button>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// // --- Slide 2 ---
// const SlideTwo = () => {
//   return (
//     <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
//       <AnimatedBackground backgroundImage={slide2} />
//       <div className="absolute inset-0 bg-black/50" />
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.3 }}
//         className="relative z-10 max-w-3xl text-white space-y-6 px-6"
//       >
//         <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight drop-shadow-xl">
//           Unlock Your <span className="text-[#3BAFDA]">Commercial</span> Potential
//         </h2>
//         <p className="text-xl md:text-2xl font-normal leading-relaxed">
//           Secure high-performing assets, from office spaces to retail hubs. Your path to passive
//           income starts here.
//         </p>
//       </motion.div>
//     </section>
//   );
// };

// // --- Slide 3 ---
// const SlideThree = () => {
//   return (
//     <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
//       <AnimatedBackground backgroundImage={slide3} />
//       <div className="absolute inset-0 bg-black/50" />
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.3 }}
//         className="relative z-10 max-w-3xl text-white space-y-6 px-6"
//       >
//         <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight drop-shadow-xl">
//           Find Your <span className="text-[#3BAFDA]">Perfect</span> Residence
//         </h2>
//         <p className="text-xl md:text-2xl font-normal leading-relaxed">
//           Browse thousands of verified homes, schedule tours, and get approved faster than ever
//           before.
//         </p>
//       </motion.div>
//     </section>
//   );
// };


























import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

// Local Images
import slide1 from "../../assets/home/slide1.jpg";
import slide2 from "../../assets/home/slide2.jpg";
import slide3 from "../../assets/home/slide3.jpg";

// --- Reusable Button ---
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

// --- Animated Background ---
const AnimatedBackground = ({ backgroundImage, imageFit = "cover" }) => (
  <motion.div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: imageFit,
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  />
);

// --- Main MultiHero Component ---
export default function MultiHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [<SlideOne key={0} />, <SlideTwo key={1} />, <SlideThree key={2} />];

  return (
    <div className="relative w-full min-h-screen overflow-hidden font-sans">
      <Helmet>
        <title>SpacesWala | Find Your Dream Property</title>
        <meta
          name="description"
          content="Find your dream property with SpacesWala. Explore verified residential and commercial listings with ease and security."
        />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="SpacesWala" />
        <meta property="og:title" content="SpacesWala | Find Your Dream Property" />
        <meta
          property="og:description"
          content="Buy, sell, or rent verified residential and commercial properties with SpacesWala – India’s trusted real estate platform."
        />
        <meta property="og:url" content="https://usystem.solutions/" />
        <meta property="og:image" content={slide1} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SpacesWala | Find Your Dream Property" />
        <meta
          name="twitter:description"
          content="Explore verified properties and invest smartly with SpacesWala – your trusted real estate partner."
        />
        <meta name="twitter:image" content={slide1} />
      </Helmet>

      {/* Slide Transition */}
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
            className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${activeSlide === index ? "bg-white" : "bg-transparent opacity-50 hover:opacity-75"
              }`}
          />
        ))}
      </div>
    </div>
  );
}

// --- Slide 1 ---
const SlideOne = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={slide1} />

      <motion.div
        className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white drop-shadow-lg leading-snug text-center">
          Find Your <span className="block mt-2 font-normal">Dream Property</span>
          <span className="block mt-4 text-[#3BAFDA] bg-white/20 px-3 py-1 rounded-lg shadow-sm font-normal">
            with SpacesWala
          </span>
        </h1>

        {/* Search Bar */}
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
          <Button>Search</Button>
        </motion.div>

        {/* Login/Signup Button */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            variant="hero"
            size="lg"
            onClick={() => navigate("/login")}
            className="bg-[#3BAFDA] text-white shadow-lg hover:bg-[#2E9CC8] px-8"
          >
            Login / Signup
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// --- Slide 2 ---
const SlideTwo = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={slide2} />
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
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground backgroundImage={slide3} />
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
