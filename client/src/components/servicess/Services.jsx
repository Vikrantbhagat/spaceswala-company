// import React, { useState, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   MapPin,
//   Search,
//   ChevronDown,
//   Phone,
//   Home,
//   Layers3,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // Components
// import ServicessEdge from "./ServicessEdge";
// import FeatureDevelopers from "./FeatureDevelopers";
// import RecommendedSellers from "./Recommendedsellers";

// // Images
// import Image1 from "../../assets/servicess/Image_1.avif";
// import Image2 from "../../assets/servicess/Image_2.avif";
// import Image3 from "../../assets/servicess/Image_3.avif";

// export default function PropertySearch() {
//   const [activeTab, setActiveTab] = useState("BUY");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedCity, setSelectedCity] = useState("Pune");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedBuilder, setSelectedBuilder] = useState(null);

//   const navigate = useNavigate();

//   const tabs = ["BUY", "RENT", "COMMERCIAL", "PG/CO-LIVING", "PLOTS"];
//   const cityLocalities = {
//     Pune: ["Ravet", "Baner", "Wakad", "Wagholi", "Punawale"],
//     Mumbai: ["Andheri", "Bandra", "Juhu", "Powai", "Borivali"],
//     Bangalore: [
//       "Whitefield",
//       "Indiranagar",
//       "Koramangala",
//       "HSR Layout",
//       "Jayanagar",
//     ],
//     Delhi: ["Dwarka", "Saket", "Rohini", "Vasant Kunj", "Karol Bagh"],
//   };
//   const localities = cityLocalities[selectedCity];

//   const recommendations = [
//     {
//       price: "₹1.12 Cr - 1.64 Cr",
//       name: "Sapphire Residences",
//       developer: "Property One Developers",
//       bhk: "2, 3 BHK Apartments",
//       location: "Kharadi, Pune",
//       image: Image1,
//       phone: "+91 9876543210",
//     },
//     {
//       price: "₹1.54 Cr - 3.14 Cr",
//       name: "The Grand Utopia",
//       developer: "Visionary Group",
//       bhk: "3, 3.5, 4, 4.5 BHK Apartments",
//       location: "Akurdi, Pune",
//       image: Image2,
//       phone: "+91 9123456780",
//     },
//     {
//       price: "₹2.23 Cr - 4.07 Cr",
//       name: "Skylight Towers",
//       developer: "Luxurious Builders",
//       bhk: "3, 4, 4.5 BHK Apartments",
//       location: "Viman Nagar, Pune",
//       image: Image3,
//       phone: "+91 9988776655",
//     },
//   ];

//   const backgroundMap = {
//     BUY: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
//     RENT: "https://i.pinimg.com/1200x/03/49/33/0349339106685f7023fc1c28403e27d2.jpg",
//     COMMERCIAL:
//       "https://i.pinimg.com/736x/b3/11/99/b31199ee68ccf26ceee7c9893c686c58.jpg",
//     "PG/CO-LIVING":
//       "https://i.pinimg.com/736x/f6/4f/41/f64f414d6e78cb4c8d836e2e9d43f0ca.jpg",
//     PLOTS:
//       "https://i.pinimg.com/1200x/cf/7b/19/cf7b19b373101899db16f6ed6b82afd5.jpg",
//   };

//   const handleSearch = useCallback(() => {
//     if (searchQuery.trim())
//       navigate(
//         `/search?city=${selectedCity}&query=${encodeURIComponent(searchQuery)}`
//       );
//     else if (selectedCity) navigate(`/search?city=${selectedCity}`);
//   }, [navigate, searchQuery, selectedCity]);

//   const openModal = (builder) => {
//     setSelectedBuilder(builder);
//     setIsModalOpen(true);
//     document.body.style.overflow = "hidden";
//   };
//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedBuilder(null);
//     document.body.style.overflow = "unset";
//   };

//   return (
//     <div className="font-sans text-gray-900 w-full overflow-x-hidden">
//       {/* HERO SECTION */}
//       <section className="relative w-full min-h-[650px] flex flex-col items-center justify-center overflow-hidden">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={activeTab}
//             className="absolute inset-0 bg-cover bg-center"
//             style={{
//               backgroundImage: `url(${backgroundMap[activeTab]})`,
//               filter: "brightness(0.5)",
//             }}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8 }}
//           />
//         </AnimatePresence>

//         {/* Hero Content */}
//         <div className="z-10 w-full flex flex-col items-center px-4 md:px-8 lg:px-16">
//           <motion.div
//             className="text-center max-w-4xl"
//             initial={{ y: -30, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
//           >
//             <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight drop-shadow-xl">
//               Discover Your{" "}
//               <span className="text-blue-400">Perfect Property</span>
//             </h1>
//             <p className="text-base sm:text-xl text-gray-200 font-medium mb-10">
//               64,000+ verified listings. Top developers. A seamless search
//               experience.
//             </p>
//           </motion.div>

//           {/* Tabs */}
//           <div className="flex flex-wrap justify-center bg-white rounded-full p-1 shadow-2xl z-20 gap-2">
//             {tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
//                   activeTab === tab
//                     ? "bg-blue-600 text-white shadow-md"
//                     : "text-gray-700 hover:bg-blue-50"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Search Bar */}
//           <motion.div
//             className="w-full max-w-5xl mt-4 bg-white rounded-2xl shadow-2xl p-4 flex flex-col z-20"
//             initial={{ y: 50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
//           >
//             <div className="flex flex-col sm:flex-row items-stretch gap-3">
//               <div className="relative flex items-center w-full sm:w-1/4 min-w-[150px] px-3 py-2 border border-gray-200 rounded-xl bg-white hover:border-blue-400 transition-all">
//                 <MapPin className="w-5 h-5 text-blue-600 mr-2" />
//                 <select
//                   value={selectedCity}
//                   onChange={(e) => {
//                     setSelectedCity(e.target.value);
//                     setSearchQuery("");
//                   }}
//                   className="w-full text-base font-medium text-gray-800 bg-transparent outline-none appearance-none cursor-pointer"
//                 >
//                   {Object.keys(cityLocalities).map((city) => (
//                     <option key={city} value={city}>
//                       {city}
//                     </option>
//                   ))}
//                 </select>
//                 <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
//               </div>

//               <div className="relative flex-1 flex items-center px-3 py-2 border border-gray-200 rounded-xl bg-white focus-within:border-blue-400 transition-all">
//                 <Search className="w-5 h-5 text-gray-500 mr-2" />
//                 <input
//                   type="text"
//                   placeholder={`Search in ${selectedCity} for locality, project, or builder...`}
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//                   className="w-full text-base text-gray-700 bg-transparent outline-none placeholder-gray-500"
//                 />
//               </div>

//               <button
//                 onClick={handleSearch}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl px-6 py-3 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto"
//               >
//                 Search
//               </button>
//             </div>

//             {/* Localities */}
//             <div className="flex flex-wrap items-center mt-3 pt-3 border-t border-gray-100 gap-2">
//               <Layers3 className="w-4 h-4 text-gray-500 flex-shrink-0" />
//               <span className="text-sm font-medium text-gray-600 mr-1 hidden sm:inline">
//                 Popular Localities:
//               </span>
//               {localities.slice(0, 5).map((loc) => (
//                 <button
//                   key={loc}
//                   onClick={() =>
//                     navigate(`/search?city=${selectedCity}&query=${loc}`)
//                   }
//                   className="px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap"
//                 >
//                   {loc}
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* RECOMMENDATIONS - FULL WIDTH */}
//       <section className="w-full py-16 bg-gray-50 px-6 md:px-10 lg:px-16">
//         <div className="w-full">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//             <h2 className="text-3xl font-bold text-blue-800">
//               Exclusive New Projects
//             </h2>
//             <button className="text-blue-600 font-semibold border-2 border-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
//               View All Projects &gt;
//             </button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {recommendations.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5"
//               >
//                 <div className="relative h-48">
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="w-full h-full object-cover"
//                   />
//                   <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-semibold">
//                     {item.bhk.split(" ")[0]}
//                   </span>
//                 </div>
//                 <div className="p-4">
//                   <h3 className="text-xl font-bold text-blue-800 truncate">
//                     {item.name}
//                   </h3>
//                   <p className="text-gray-600 text-sm flex items-center gap-1 mt-1">
//                     <MapPin className="w-3.5 h-3.5 text-gray-500" />
//                     {item.location}
//                   </p>
//                   <p className="text-blue-700 font-extrabold text-lg mt-3">
//                     {item.price.split("-")[0].trim()}
//                   </p>
//                   <p className="text-gray-500 text-xs mt-1">
//                     By {item.developer}
//                   </p>
//                   <button
//                     className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl py-2.5 transition-colors"
//                     onClick={() => openModal(item)}
//                   >
//                     Enquire Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* MODAL */}
//       <AnimatePresence>
//         {isModalOpen && selectedBuilder && (
//           <motion.div
//             className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={closeModal}
//           >
//             <motion.div
//               className="bg-white rounded-2xl w-full max-w-md p-6 relative"
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <button
//                 onClick={closeModal}
//                 className="absolute top-3 right-3 text-gray-500 text-2xl font-light"
//               >
//                 &times;
//               </button>
//               <h2 className="text-2xl font-bold text-blue-700 mb-2">
//                 Connect with the Seller
//               </h2>
//               <p className="text-gray-600 mb-6">
//                 Get property details and a direct callback.
//               </p>

//               <div className="flex items-center gap-3 mb-6 p-3 bg-blue-50 rounded-xl border border-blue-200">
//                 <div className="w-12 h-12 bg-blue-600 flex items-center justify-center rounded-full text-white text-xl font-bold">
//                   {selectedBuilder.developer.charAt(0)}
//                 </div>
//                 <div>
//                   <p className="font-semibold text-lg text-gray-800">
//                     {selectedBuilder.developer}
//                   </p>
//                   <p className="text-blue-600 text-sm flex items-center gap-1 font-medium">
//                     <Phone className="w-3.5 h-3.5" />
//                     {selectedBuilder.phone}
//                   </p>
//                 </div>
//               </div>

//               <form onSubmit={(e) => e.preventDefault()}>
//                 <input
//                   type="text"
//                   placeholder="Your Name"
//                   className="w-full border-b py-2 mb-4 text-base focus:outline-none focus:border-blue-500 transition"
//                 />
//                 <input
//                   type="tel"
//                   placeholder="+91 Your Phone Number"
//                   className="w-full border-b py-2 mb-4 text-base focus:outline-none focus:border-blue-500 transition"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Your Email (Optional)"
//                   className="w-full border-b py-2 mb-5 text-base focus:outline-none focus:border-blue-500 transition"
//                 />

//                 <label className="flex items-center gap-2 text-gray-700 mb-6 text-sm">
//                   <input
//                     type="checkbox"
//                     defaultChecked
//                     className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
//                   />
//                   I agree to be contacted
//                 </label>

//                 <button
//                   type="submit"
//                   className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors"
//                 >
//                   Get Contact Details
//                 </button>
//               </form>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Sub-components */}
//       <ServicessEdge />
//       <FeatureDevelopers />
//       <RecommendedSellers />
//     </div>
//   );
// }


import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Search, ChevronDown, Phone, Layers3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async"; // ✅ for meta tags

import ServicessEdge from "./ServicessEdge";
import FeatureDevelopers from "./FeatureDevelopers";
import RecommendedSellers from "./Recommendedsellers";

import Image1 from "../../assets/servicess/Image_1.avif";
import Image2 from "../../assets/servicess/Image_2.avif";
import Image3 from "../../assets/servicess/Image_3.avif";

export default function PropertySearch() {
  const [activeTab, setActiveTab] = useState("BUY");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("Pune");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBuilder, setSelectedBuilder] = useState(null);
  const navigate = useNavigate();

  const tabs = ["BUY", "RENT", "COMMERCIAL", "PG/CO-LIVING", "PLOTS"];

  const cityLocalities = {
    Pune: ["Ravet", "Baner", "Wakad", "Wagholi", "Punawale"],
    Mumbai: ["Andheri", "Bandra", "Juhu", "Powai", "Borivali"],
    Bangalore: ["Whitefield", "Indiranagar", "Koramangala", "HSR Layout", "Jayanagar"],
    Delhi: ["Dwarka", "Saket", "Rohini", "Vasant Kunj", "Karol Bagh"],
  };

  const localities = cityLocalities[selectedCity];

  const recommendations = [
    {
      price: "₹1.12 Cr - 1.64 Cr",
      name: "Sapphire Residences",
      developer: "Property One Developers",
      bhk: "2, 3 BHK Apartments",
      location: "Kharadi, Pune",
      image: Image1,
      phone: "+91 9876543210",
    },
    {
      price: "₹1.54 Cr - 3.14 Cr",
      name: "The Grand Utopia",
      developer: "Visionary Group",
      bhk: "3, 3.5, 4, 4.5 BHK Apartments",
      location: "Akurdi, Pune",
      image: Image2,
      phone: "+91 9123456780",
    },
    {
      price: "₹2.23 Cr - 4.07 Cr",
      name: "Skylight Towers",
      developer: "Luxurious Builders",
      bhk: "3, 4, 4.5 BHK Apartments",
      location: "Viman Nagar, Pune",
      image: Image3,
      phone: "+91 9988776655",
    },
  ];

  // ✅ Background image (also used as OG thumbnail)
  const backgroundMap = {
    BUY: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    RENT: "https://i.pinimg.com/1200x/03/49/33/0349339106685f7023fc1c28403e27d2.jpg",
    COMMERCIAL: "https://i.pinimg.com/736x/b3/11/99/b31199ee68ccf26ceee7c9893c686c58.jpg",
    "PG/CO-LIVING": "https://i.pinimg.com/736x/f6/4f/41/f64f414d6e78cb4c8d836e2e9d43f0ca.jpg",
    PLOTS: "https://i.pinimg.com/1200x/cf/7b/19/cf7b19b373101899db16f6ed6b82afd5.jpg",
  };

  const shareThumbnail = backgroundMap[activeTab];

  const handleSearch = useCallback(() => {
    if (searchQuery.trim())
      navigate(`/search?city=${selectedCity}&query=${encodeURIComponent(searchQuery)}`);
    else if (selectedCity) navigate(`/search?city=${selectedCity}`);
  }, [navigate, searchQuery, selectedCity]);

  const openModal = (builder) => {
    setSelectedBuilder(builder);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBuilder(null);
    document.body.style.overflow = "unset";
  };

  return (
    <div className="font-sans font-light tracking-wide leading-relaxed text-gray-900 w-full overflow-x-hidden">
      {/* ✅ SEO & OG META TAGS */}
      <Helmet>
        <title>{`${activeTab} Properties in ${selectedCity} | Spaceswala`}</title>
        <meta
          name="description"
          content={`Explore top ${activeTab.toLowerCase()} properties in ${selectedCity}. Verified listings with top developers on Spaceswala.`}
        />
        <meta
          name="keywords"
          content={`${activeTab} properties, ${selectedCity} real estate, buy apartments, rent homes, plots, commercial spaces`}
        />

        {/* --- Open Graph (Facebook / WhatsApp / LinkedIn) --- */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${activeTab} Properties in ${selectedCity} | Spaceswala`} />
        <meta
          property="og:description"
          content={`Find ${activeTab.toLowerCase()} properties, verified developers, and exclusive offers in ${selectedCity}.`}
        />
        <meta property="og:image" content={shareThumbnail} />
        <meta property="og:url" content={`https://usystem.solutions/${activeTab.toLowerCase()}`} />
        <meta property="og:site_name" content="Spaceswala" />

        {/* --- Twitter Card --- */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${activeTab} Properties in ${selectedCity} | Spaceswala`} />
        <meta
          name="twitter:description"
          content={`Find ${activeTab.toLowerCase()} properties and verified listings in ${selectedCity} on Spaceswala.`}
        />
        <meta name="twitter:image" content={shareThumbnail} />
      </Helmet>

      {/* HERO SECTION */}
 <section className="relative w-full min-h-[650px] flex flex-col items-center justify-center overflow-hidden">
  <AnimatePresence mode="wait">
    <motion.div
      key={activeTab}
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundMap[activeTab]})`,
        filter: "brightness(0.5)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    />
  </AnimatePresence>

  <div className="z-10 w-full flex flex-col items-center px-4 md:px-8 lg:px-16">
    <motion.div
      className="text-center max-w-4xl"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
    >
      <h1 className="text-5xl md:text-6xl font-semibold text-white mb-4 leading-snug">
        Discover Your <span className="text-blue-300">Perfect Property</span>
      </h1>
      <p className="text-lg text-gray-200 mb-8">
        64,000+ verified listings. Top developers. A seamless search experience.
      </p>
    </motion.div>

    {/* Tabs */}
    <div className="flex flex-wrap justify-center bg-white rounded-full p-1 shadow-2xl z-20 gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 text-sm rounded-full font-medium tracking-wider transition-all duration-300 ${
            activeTab === tab
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-700 hover:bg-blue-50'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>

    {/* Search Bar */}
    <motion.div
      className="w-full max-w-5xl mt-4 bg-white rounded-2xl shadow-2xl p-4 flex flex-col z-20"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
    >
      <div className="flex flex-col sm:flex-row items-stretch gap-3">
        <div className="relative flex items-center w-full sm:w-1/4 min-w-[150px] px-3 py-2 border border-gray-200 rounded-xl bg-white hover:border-blue-400 transition-all">
          <MapPin className="w-5 h-5 text-blue-600 mr-2" />
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setSearchQuery('');
            }}
            className="w-full text-base bg-transparent outline-none appearance-none cursor-pointer font-light tracking-wide"
          >
            {Object.keys(cityLocalities).map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>

        <div className="relative flex-1 flex items-center px-3 py-2 border border-gray-200 rounded-xl bg-white focus-within:border-blue-400 transition-all">
          <Search className="w-5 h-5 text-gray-500 mr-2" />
          <input
            type="text"
            placeholder={`Search in ${selectedCity} for locality, project, or builder...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full text-base bg-transparent outline-none placeholder-gray-500 font-light tracking-wide"
          />
        </div>

        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-base rounded-xl px-6 py-3 transition-colors shadow-md hover:shadow-lg tracking-wider"
        >
          Search
        </button>
      </div>

      {/* Localities */}
      <div className="flex flex-wrap items-center mt-3 pt-3 border-t border-gray-100 gap-2 text-sm">
        <Layers3 className="w-4 h-4 text-gray-500 flex-shrink-0" />
        <span className="text-gray-600 mr-1 hidden sm:inline">
          Popular Localities:
        </span>
        {localities.slice(0, 5).map((loc) => (
          <button
            key={loc}
            onClick={() =>
              navigate(`/search?city=${selectedCity}&query=${loc}`)
            }
            className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors tracking-wide"
          >
            {loc}
          </button>
        ))}
      </div>
    </motion.div>

    {/* 🟩 Two Buttons Below Search Bar */}
    <div className="flex flex-wrap justify-center gap-4 mt-10">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/housekeeping')}
        className="bg-white text-blue-700 font-medium px-8 py-3 rounded-full shadow-lg hover:bg-blue-50 transition-all"
      >
        🧹 Housekeeping Services
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/interiordesign')}
        className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition-all"
      >
        🪑 Interior Designing Offers
      </motion.button>
    </div>
  </div>
</section>



      {/* RECOMMENDATIONS */}
      <section className="w-full py-16 bg-gray-50 px-6 md:px-10 lg:px-16">
        <div className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h2 className="text-3xl font-semibold text-blue-800 tracking-wide">
              Exclusive New Projects
            </h2>
            <button className="text-blue-600 font-medium border-2 border-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-100 transition-colors tracking-wide">
              View All Projects &gt;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5"
              >
                <div className="relative h-48">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded tracking-wide">
                    {item.bhk.split(" ")[0]}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-blue-800 tracking-wide truncate">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm flex items-center gap-1 mt-1 tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" />
                    {item.location}
                  </p>
                  <p className="text-blue-700 font-medium text-lg mt-3 tracking-wider">
                    {item.price.split("-")[0].trim()}
                  </p>
                  <p className="text-gray-500 text-xs mt-1 tracking-wide">
                    By {item.developer}
                  </p>
                  <button
                    className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl py-2.5 transition-colors tracking-wider"
                    onClick={() => openModal(item)}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {isModalOpen && selectedBuilder && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-md p-6 relative tracking-wide"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-gray-500 text-2xl font-light"
              >
                &times;
              </button>
              <h2 className="text-2xl font-semibold text-blue-700 mb-2 tracking-wide">
                Connect with the Seller
              </h2>
              <p className="text-gray-600 mb-6">
                Get property details and a direct callback.
              </p>

              <div className="flex items-center gap-3 mb-6 p-3 bg-blue-50 rounded-xl border border-blue-200">
                <div className="w-12 h-12 bg-blue-600 flex items-center justify-center rounded-full text-white text-xl font-medium tracking-wide">
                  {selectedBuilder.developer.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-lg text-gray-800 tracking-wide">
                    {selectedBuilder.developer}
                  </p>
                  <p className="text-blue-600 text-sm flex items-center gap-1 tracking-wide">
                    <Phone className="w-3.5 h-3.5" />
                    {selectedBuilder.phone}
                  </p>
                </div>
              </div>

              <form onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-b py-2 mb-4 text-base focus:outline-none focus:border-blue-500 transition tracking-wide"
                />
                <input
                  type="tel"
                  placeholder="+91 Your Phone Number"
                  className="w-full border-b py-2 mb-4 text-base focus:outline-none focus:border-blue-500 transition tracking-wide"
                />
                <input
                  type="email"
                  placeholder="Your Email (Optional)"
                  className="w-full border-b py-2 mb-5 text-base focus:outline-none focus:border-blue-500 transition tracking-wide"
                />

                <label className="flex items-center gap-2 text-gray-700 mb-6 text-sm tracking-wide">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  I agree to be contacted
                </label>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors tracking-wider"
                >
                  Get Contact Details
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ServicessEdge />
      <FeatureDevelopers />
      <RecommendedSellers />
    </div>
  );
}
