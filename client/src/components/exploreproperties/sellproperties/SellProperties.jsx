import React, { useState } from "react";
import { MapPin, X, Phone, Bed, Bath, Layout, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// 🏡 Animation Variants for Property Card Parallax/Reveal
const cardReveal = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  },
};

// 📞 Animation Variant for Button Pop and Wiggle
const buttonWiggle = {
  hover: {
    scale: 1.05,
    rotate: [0, 1, -1, 1, 0], // Subtle wiggle effect
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

// 🖋️ Animation Variants for Staggered Title Reveal
const titleContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05, // Stagger text per word/letter
    },
  },
};

const titleItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};


const SellProperties = () => {
  // State to manage the visibility and data of the details modal
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    // Optional: Scroll to top when modal opens
    document.body.style.overflow = 'hidden'; // Prevent scrolling background
  };

  const handleCloseDetails = () => {
    setSelectedProperty(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  // 🏘️ Property List (Data remains the same)
  const properties = [
    {
      id: 1,
      image: "https://i.pinimg.com/1200x/3b/da/04/3bda047138b94ae8cffcf5e0b52ed270.jpg",
      title: "Coastal Infinity Pool Villa",
      location: "Bandra, Mumbai",
      price: "₹3.5 Cr",
      area: "2,100 sq.ft",
      bedrooms: 4,
      bathrooms: 3,
      type: "Villa",
      postedDate: "Oct 20, 2025",
      seller: "Skyline Realty",
      description: "A stunning, contemporary villa offering panoramic sea views and a private infinity pool. Features floor-to-ceiling glass and state-of-the-art home automation systems. Located in a secure, exclusive community.",
    },
    {
      id: 2,
      image: "https://i.pinimg.com/1200x/57/c3/bd/57c3bd77cb2926f10e55e871d0c1efbe.jpg",
      title: "Modern Minimalist Home",
      location: "Hinjewadi, Pune",
      price: "₹98 Lakh",
      area: "1,450 sq.ft",
      bedrooms: 3,
      bathrooms: 2,
      type: "Apartment",
      postedDate: "Oct 25, 2025",
      seller: "PrimeSpace Realtors",
      description: "Bright and airy apartment in a prime tech hub location. Designed with minimalist aesthetics, open living spaces, and premium finishes. Perfect for young professionals and families.",
    },
    {
      id: 3,
      image: "https://i.pinimg.com/1200x/cb/a0/11/cba011a1801a83ea5bbf704e081a81d4.jpg",
      title: "Glass House with Mountain View",
      location: "Whitefield, Bengaluru",
      price: "₹2.2 Cr",
      area: "3,200 sq.ft",
      bedrooms: 5,
      bathrooms: 4,
      type: "Villa",
      postedDate: "Oct 18, 2025",
      seller: "Dream Homes India",
      description: "An architectural marvel offering 360-degree views of the surrounding mountains and forests. The entire structure maximizes natural light, creating an indoor-outdoor living experience.",
    },
    {
      id: 4,
      image: "https://i.pinimg.com/1200x/bf/f0/57/bff0573a5861be17b03e61ba7db57182.jpg",
      title: "Urban Loft with Terrace",
      location: "Kothrud, Pune",
      price: "₹72 Lakh",
      area: "980 sq.ft",
      bedrooms: 2,
      bathrooms: 2,
      type: "Apartment",
      postedDate: "Oct 26, 2025",
      seller: "UrbanNest Realty",
      description: "Stylish loft apartment featuring double-height ceilings and a spacious private terrace, ideal for urban entertaining. Recently renovated with modern industrial touches.",
    },
    {
      id: 5,
      image: "https://i.pinimg.com/1200x/0c/b0/84/0cb084ba0e882798acd70e5550b9af4a.jpg",
      title: "Contemporary Lakeside Retreat",
      location: "Velachery, Chennai",
      price: "₹1.8 Cr",
      area: "2,400 sq.ft",
      bedrooms: 4,
      bathrooms: 3,
      type: "House",
      postedDate: "Oct 23, 2025",
      seller: "HomeConnect Realty",
      description: "A serene, four-bedroom house with direct access to a private lakefront. Features open-plan living, a gourmet kitchen, and large windows maximizing water views.",
    },
    {
      id: 6,
      image: "https://i.pinimg.com/1200x/4e/e0/f6/4ee0f6e21f1816f24b93d84be82f8cb3.jpg",
      title: "Luxury Hillside Mansion",
      location: "Golf Course Road, Gurugram",
      price: "₹5.2 Cr",
      area: "4,800 sq.ft",
      bedrooms: 5,
      bathrooms: 5,
      type: "Villa",
      postedDate: "Oct 22, 2025",
      seller: "Prestige Builders",
      description: "An opulent five-bedroom mansion situated on a secluded hillside. Includes a home theatre, private gym, and fully landscaped gardens. Unmatched security and privacy.",
    },
    {
      id: 7,
      image: "https://i.pinimg.com/1200x/b9/b2/1f/b9b21f27dd6bc357c2143713b9b0093b.jpg",
      title: "Sunlit Studio in High-Rise",
      location: "Powai, Mumbai",
      price: "₹65 Lakh",
      area: "550 sq.ft",
      bedrooms: 1,
      bathrooms: 1,
      type: "Studio",
      postedDate: "Oct 24, 2025",
      seller: "CitySpace Realtors",
      description: "Efficiently designed studio apartment on a high floor, offering excellent natural light and city skyline views. Ideal investment property or first-time home.",
    },
    {
      id: 8,
      image: "https://i.pinimg.com/1200x/f6/e3/dc/f6e3dc462d8b957579118dcf6ad39437.jpg",
      title: "Rustic Farmhouse Estate",
      location: "Calangute, Goa",
      price: "₹3.8 Cr",
      area: "3,600 sq.ft",
      bedrooms: 4,
      bathrooms: 4,
      type: "House",
      postedDate: "Oct 15, 2025",
      seller: "GoaPrime Estates",
      description: "A beautiful, rustic-themed farmhouse with a large courtyard and lush grounds. Features traditional Goan architecture modernized for luxury living. Includes staff quarters.",
    },
    {
      id: 9,
      image: "https://i.pinimg.com/1200x/f2/92/07/f29207d074ca805967254929374d18fd.jpg",
      title: "Skylight Penthouse",
      location: "Banjara Hills, Hyderabad",
      price: "₹2.9 Cr",
      area: "2,700 sq.ft",
      bedrooms: 4,
      bathrooms: 3,
      type: "Penthouse",
      postedDate: "Oct 21, 2025",
      seller: "SkyView Realty",
      description: "Exclusive top-floor penthouse with stunning city views, a private rooftop deck, and multiple skylights to flood the interior with light. Truly luxurious urban living.",
    },
    {
      id: 10,
      image: "https://i.pinimg.com/1200x/4e/e0/f6/4ee0f6e21f1816f24b93d84be82f8cb3.jpg", // Reused image as you provided 9 and we need 10
      title: "Compact 2BHK Starter Home",
      location: "Kukatpally, Hyderabad",
      price: "₹58 Lakh",
      area: "900 sq.ft",
      bedrooms: 2,
      bathrooms: 2,
      type: "Apartment",
      postedDate: "Oct 27, 2025",
      seller: "HomeLink Properties",
      description: "An efficiently laid out 2BHK perfect for first-time buyers or as an investment. Located close to public transport and amenities in a rapidly developing area.",
    },
  ];

  const filtered = properties;
  
  // Split title for letter-by-letter stagger
  const heroTitle = "Discover Your Dream Property.".split(" ");

  // Helper component for detail items - Uses font-medium
  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-center space-x-3 p-3 bg-gray-100 rounded-lg">
      <Icon size={20} className="text-amber-600" />
      <div>
        <p className="text-sm font-normal text-gray-500">{label}</p>
        <p className="text-lg font-medium text-gray-800">{value}</p> 
      </div>
    </div>
  );

  return (
    // Base container uses font-sans
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* 🌌 Hero Section - Prominent Image (Remains Dark for High Contrast) */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden border-b border-gray-700">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Home"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" /> 
        
        <motion.div
          className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-5xl w-full"
          initial="hidden"
          animate="visible"
          variants={titleContainer}
        >
          
          {/* Staggered Title Reveal - CHANGED from font-semibold to font-medium */}
          <h1 className="text-5xl md:text-7xl font-medium mb-4 leading-snug tracking-tighter drop-shadow-lg">
            {heroTitle.map((word, index) => (
              <span key={index} className="inline-block mr-3">
                {word.split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    variants={titleItem}
                    className={letter === '.' ? 'text-amber-400' : 'text-white'}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          
          {/* Subtitle - Uses font-light */}
          <motion.p 
            className="text-xl text-gray-300 mb-8 font-light drop-shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            Explore luxurious, hand-picked listings from trusted developers across India.
          </motion.p>
          
        </motion.div>
      </section>

      {/* 🏠 Listings Section (Light Mode) */}
      <div id="sell-listings" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Section Title - Uses font-semibold */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-12 border-b-2 border-amber-300/50 pb-2 tracking-tight">
            Exclusive Listings
        </h2>

        {/* Property Grid with Parallax Scroll Animation */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div 
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
            >
              {filtered.map((property) => (
                <motion.div
                  key={property.id}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="visible" // Parallax trigger on scroll
                  viewport={{ once: true, amount: 0.3 }}
                  className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-200"
                  whileHover={{ 
                    y: -5, 
                    boxShadow: "0 0 40px rgba(217, 119, 6, 0.2)", // Warm bronze halo effect
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-56 object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-amber-600 text-white text-xs px-3 py-1 rounded-full font-normal shadow-md">
                      {property.type}
                    </span>
                  </div>

                  {/* Card content with refined typography and spacing */}
                  <div className="p-6"> 
                    {/* Title - Uses font-semibold */}
                    <h3 className="text-xl font-semibold text-gray-900 line-clamp-1 mb-1">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 text-sm mb-4">
                      <MapPin size={16} className="mr-1 text-amber-500" />
                      {property.location}
                    </div>

                    {/* Refined Price Emphasis - Uses font-semibold */}
                    <p className="text-3xl font-semibold text-amber-700 mb-4 tracking-tight">
                      {property.price}
                    </p>

                    {/* Key Metrics - Uses font-medium for less boldness */}
                    <div className="grid grid-cols-3 gap-3 text-center border-t border-gray-200 pt-4 pb-2">
                      {/* Bed */}
                      <div className="flex flex-col items-center">
                        <Bed size={20} className="text-amber-500 mb-1" />
                        <span className="text-base font-medium text-gray-800">{property.bedrooms}</span>
                        <span className="text-xs font-normal text-gray-500">Bedrooms</span>
                      </div>
                      {/* Bath */}
                      <div className="flex flex-col items-center">
                        <Bath size={20} className="text-amber-500 mb-1" />
                        <span className="text-base font-medium text-gray-800">{property.bathrooms}</span>
                        <span className="text-xs font-normal text-gray-500">Bathrooms</span>
                      </div>
                      {/* Area (split for presentation) */}
                      <div className="flex flex-col items-center">
                        <Layout size={20} className="text-amber-500 mb-1" />
                        <span className="text-base font-medium text-gray-800">{property.area.split(' ')[0]}</span>
                        <span className="text-xs font-normal text-gray-500">{property.area.split(' ')[1]}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        Posted by <span className="font-normal text-gray-800">{property.seller}</span>
                      </p>
                      
                      {/* View Details Button - Uses font-semibold */}
                      <button 
                        onClick={() => handleViewDetails(property)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-semibold 
                                   transition-all duration-300 shadow-md min-w-fit
                                   hover:bg-amber-600 hover:shadow-lg hover:shadow-amber-500/50"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-gray-500 mt-10 text-xl"
            >
              No properties found.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* 🌟 Final CTA Section - High Contrast (Dark Mode) */}
      <section className="bg-gray-800 text-white py-16 px-4 sm:px-6 lg:px-8 mt-20 text-center">
        {/* Title - Uses font-semibold */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Ready to List Your Premium Property?
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
          Reach our exclusive network of serious buyers and close your deal quickly with professional guidance.
        </p>
        {/* Button - Uses font-semibold */}
        <motion.button 
          className="bg-amber-600 text-white font-semibold px-10 py-3 rounded-full shadow-2xl hover:bg-amber-700 transition flex items-center mx-auto gap-3 shadow-amber-500/50"
          whileHover="hover"
          variants={buttonWiggle}
        >
          <Phone size={18} />
          Contact Listing Team
        </motion.button>
      </section>
      
      {/* Footer (Simplified - Light Mode) */}
      <footer className="py-6 text-center text-xs text-gray-500">
        &copy; 2025 Prestige Properties. All Rights Reserved.
      </footer>

      {/* 🏡 Property Details Modal (Light Mode) */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            className="fixed inset-0 z-50 bg-gray-900/90 backdrop-blur-sm flex justify-center p-4 sm:p-8 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-2xl max-w-5xl w-full my-auto overflow-hidden relative"
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseDetails}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition z-10 p-2 bg-white rounded-full shadow-md"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image Section */}
                <div className="relative h-64 md:h-full">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-4 left-4 bg-amber-600 text-white text-md px-4 py-2 rounded-full font-normal shadow-lg">
                    {selectedProperty.type}
                  </span>
                </div>

                {/* Details Content */}
                <div className="p-6 md:p-10">
                  {/* Title - Uses font-semibold */}
                  <h2 className="text-4xl font-semibold text-gray-900 mb-2 leading-tight">
                    {selectedProperty.title}
                  </h2>
                  <div className="flex items-center text-gray-600 text-lg mb-6">
                    <MapPin size={20} className="mr-2 text-amber-500" />
                    {selectedProperty.location}
                  </div>

                  {/* Price - Uses font-semibold */}
                  <div className="mb-8 p-4 bg-amber-50 rounded-lg">
                    <p className="text-sm font-normal text-amber-700">Asking Price</p>
                    <p className="text-4xl font-semibold text-amber-700 tracking-tight">
                      {selectedProperty.price}
                    </p>
                  </div>

                  {/* Key Metrics (DetailItem component values use font-medium) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                    <DetailItem icon={Bed} label="Bedrooms" value={selectedProperty.bedrooms} />
                    <DetailItem icon={Bath} label="Bathrooms" value={selectedProperty.bathrooms} />
                    <DetailItem icon={Layout} label="Area" value={selectedProperty.area} />
                  </div>

                  {/* Description - Uses font-semibold */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-1">About the Property</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedProperty.description}
                    </p>
                  </div>

                  {/* Seller Info & Contact - Agent name uses font-medium */}
                  <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                    <div>
                      <p className="text-sm text-gray-500 flex items-center mb-1">
                         <Calendar size={14} className="mr-1" /> Posted: {selectedProperty.postedDate}
                      </p>
                      <p className="text-md font-medium text-gray-800">
                        Listing Agent: {selectedProperty.seller}
                      </p>
                    </div>
                    
                    <button 
                      className="bg-amber-600 text-white px-5 py-2 rounded-full text-sm font-semibold 
                                 transition-colors hover:bg-amber-700 flex items-center gap-2"
                    >
                      <Phone size={16} /> Call Now
                    </button>
                  </div>
                  
                  {/* Back Button for UX */}
                  <button
                    onClick={handleCloseDetails}
                    className="mt-6 w-full text-center text-gray-600 hover:text-amber-600 transition text-sm font-semibold"
                  >
                    ← Back to Listings
                  </button>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SellProperties;
