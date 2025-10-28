import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Crown,
  MapPin,
  ArrowRight,
  Gem,
  Sparkles,
} from "lucide-react";

const luxuryProjects = [
  {
    name: "The Imperial Heights",
    location: "Sector 150, Noida",
    price: "₹4.5 Cr* Onwards",
    description:
      "Experience elevated living with panoramic views, smart home automation, and world-class amenities.",
    image:
      "https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=722",
  },
  {
    name: "Skyline Grandeur",
    location: "Worli, Mumbai",
    price: "₹8.9 Cr* Onwards",
    description:
      "Ultra-luxury 4 & 5 BHK residences overlooking the Arabian Sea — sophistication meets serenity.",
    image:
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  },
  {
    name: "Elysium One",
    location: "Whitefield, Bangalore",
    price: "₹3.8 Cr* Onwards",
    description:
      "Modern architecture, lush green surroundings, and elite clubhouse experiences await you.",
    image:
      "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  },
  {
    name: "Palm Royale Residences",
    location: "Gurugram, Delhi NCR",
    price: "₹5.2 Cr* Onwards",
    description:
      "A landmark of exclusivity, blending nature with technology for a refined lifestyle.",
    image:
      "https://images.unsplash.com/photo-1600585154356-596af9009e82?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  },
  {
    name: "Azure Crown Villas",
    location: "Hyderabad",
    price: "₹4.8 Cr* Onwards",
    description:
      "Luxury villas inspired by Mediterranean design with private pools and terrace lounges.",
    image:
      "https://images.unsplash.com/photo-1598237601466-29c3b9924f85?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  },
  {
    name: "Ocean Pearl Towers",
    location: "Chennai Marina",
    price: "₹6.7 Cr* Onwards",
    description:
      "Breathtaking ocean views and lavish penthouses designed for modern royalty.",
    image:
      "https://images.unsplash.com/photo-1600585154101-049d64fa2e3b?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  },
];

const Luxury = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? luxuryProjects : luxuryProjects.slice(0, 3);

  return (
    <div className="relative bg-gradient-to-b from-[#faf7f2] via-[#fdfcfb] to-[#f5efe0] text-gray-900 overflow-hidden">
      {/* 🏰 HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1761437855513-62eadb48008d?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=663"
          alt="Luxury Villas"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.55]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15)_0%,transparent_70%)]"></div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8, 1], y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute inset-0 flex justify-center items-center"
        >
          <Sparkles className="text-yellow-400 w-12 h-12 opacity-40" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center text-white px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="flex justify-center items-center mb-6"
          >
            <Crown className="w-10 h-10 text-yellow-400 drop-shadow-[0_0_20px_rgba(255,215,0,0.6)] mr-3" />
            <h1 className="text-5xl md:text-7xl font-light tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-600">
              Luxury Redefined
            </h1>
          </motion.div>
          <p className="max-w-2xl mx-auto text-gray-200 text-lg md:text-xl font-light leading-relaxed">
            Where architectural mastery meets timeless elegance — experience the art of living in its purest form.
          </p>
        </motion.div>
      </section>

      {/* 🌟 SIGNATURE COLLECTION SECTION */}
      <div className="relative bg-gradient-to-b from-[#faf7f2] via-[#fdfcfb] to-[#f5efe0] text-gray-900 py-32 px-6 md:px-16 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://i.pinimg.com/originals/5d/0e/eb/5d0eeb6b0e3d73b2e14f3e79daaa2f84.jpg')] bg-cover bg-center opacity-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,240,200,0.2)_0%,transparent_70%)]"></div>

        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-20 relative z-10 max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-center mb-5">
            <Gem className="text-yellow-600 w-10 h-10 mr-3 drop-shadow-[0_4px_10px_rgba(255,215,0,0.5)]" />
            <h1 className="text-4xl md:text-6xl font-light tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-yellow-700 leading-tight">
              The Signature Collection
            </h1>
          </div>
          <p className="text-gray-700 max-w-3xl mx-auto text-base md:text-lg font-light mt-4 leading-relaxed">
            Discover{" "}
            <span className="font-medium text-yellow-700">Spaceswala’s</span>{" "}
            most prestigious properties — a curated selection of
            <span className="text-yellow-700 font-medium ml-1">
              architectural masterpieces
            </span>{" "}
            designed for an unparalleled lifestyle.
          </p>

          <motion.button
            onClick={() => setShowAll(!showAll)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mt-8 flex items-center gap-3 px-8 py-3 mx-auto rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-base font-semibold shadow-xl hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Crown className="w-5 h-5" />{" "}
            {showAll ? "Show Less" : "View All Elite Homes"}{" "}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* 🏙️ LUXURY PROJECT CARDS SECTION */}
        <motion.div layout className="relative z-10 grid gap-12 md:grid-cols-3">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-yellow-100 hover:shadow-2xl hover:border-yellow-300 transition-all duration-500"
            >
              <div className="overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60"></div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {project.name}
                </h3>
                <p className="flex items-center justify-center text-gray-600 text-sm mb-3">
                  <MapPin className="w-4 h-4 text-yellow-600 mr-1" />
                  {project.location}
                </p>
                <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                <div className="text-yellow-700 font-semibold">
                  {project.price}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Luxury;
