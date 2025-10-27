import React from "react";
import { motion } from "framer-motion";
import {
  Crown,
  MapPin,
  ArrowRight,
  DollarSign,
  Gem,
  Building2,
  Shield,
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
];

const Luxury = () => {
  return (
    <div className="relative bg-gradient-to-b from-[#faf7f2] via-[#fdfcfb] to-[#f5efe0] text-gray-900 py-32 px-6 md:px-16 overflow-hidden min-h-screen">
      {/* Subtle marble pattern background */}
      <div className="absolute inset-0 bg-[url('https://i.pinimg.com/originals/5d/0e/eb/5d0eeb6b0e3d73b2e14f3e79daaa2f84.jpg')] bg-cover bg-center opacity-10 pointer-events-none"></div>

      {/* Soft radial gold glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,240,200,0.2)_0%,transparent_70%)]"></div>

      {/* Hero Section */}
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
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 flex items-center gap-3 px-8 py-3 mx-auto rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-base font-semibold shadow-xl hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Crown className="w-5 h-5" /> View All Elite Homes{" "}
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto relative z-10">
        {luxuryProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.1 }}
            className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm border border-yellow-100 shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:shadow-yellow-200/60"
          >
            <div className="relative overflow-hidden h-72">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover transform group-hover:scale-[1.05] transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 leading-snug group-hover:text-yellow-700 transition-colors duration-300">
                {project.name}
              </h3>
              <p className="flex items-center text-gray-500 font-medium text-base pb-3 border-b border-gray-100">
                <MapPin className="w-4 h-4 mr-2 text-yellow-500" />
                {project.location}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed h-10 overflow-hidden">
                {project.description}
              </p>
              <div className="pt-3 flex items-center justify-between">
                <span className="flex items-center text-xl font-bold text-yellow-700">
                  <DollarSign className="w-5 h-5 mr-1 text-yellow-600" />
                  {project.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500 text-yellow-700 font-semibold text-sm transition-all duration-300 transform hover:bg-yellow-500 hover:text-white"
                >
                  View <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Decorative gold accent */}
            <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-yellow-400 to-yellow-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
          </motion.div>
        ))}
      </div>

      {/* WHY CHOOSE SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
        className="mt-32 text-center max-w-6xl mx-auto relative z-10"
      >
        <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-12">
          Why Choose{" "}
          <span className="text-yellow-700 font-medium">Spaceswala Luxury</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white/90 rounded-2xl shadow-md p-8 hover:shadow-lg hover:shadow-yellow-200/50 transition-all duration-300">
            <Building2 className="w-10 h-10 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Architectural Brilliance
            </h3>
            <p className="text-gray-600 text-sm">
              Each project is crafted with world-class design, innovative
              layouts, and refined interiors.
            </p>
          </div>
          <div className="bg-white/90 rounded-2xl shadow-md p-8 hover:shadow-lg hover:shadow-yellow-200/50 transition-all duration-300">
            <Shield className="w-10 h-10 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Trusted Assurance
            </h3>
            <p className="text-gray-600 text-sm">
              Every property comes with verified documentation, transparent
              pricing, and secure transactions.
            </p>
          </div>
          <div className="bg-white/90 rounded-2xl shadow-md p-8 hover:shadow-lg hover:shadow-yellow-200/50 transition-all duration-300">
            <Sparkles className="w-10 h-10 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Elite Experiences
            </h3>
            <p className="text-gray-600 text-sm">
              Curated amenities, bespoke concierge services, and signature
              aesthetics set our homes apart.
            </p>
          </div>
        </div>
      </motion.div>

      {/* LIFESTYLE SECTION */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        viewport={{ once: true }}
        className="relative mt-32 rounded-3xl overflow-hidden max-w-7xl mx-auto"
      >
        <img
          src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170"
          alt="Luxury Lifestyle"
          className="w-full h-[450px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-white text-3xl md:text-5xl font-light mb-4">
            The Lifestyle You{" "}
            <span className="text-yellow-400 font-medium">Deserve</span>
          </h2>
          <p className="text-gray-200 text-base md:text-lg max-w-2xl">
            From skyline penthouses to seaside villas — experience life at its
            most refined with Spaceswala’s luxury homes.
          </p>
        </div>
      </motion.div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.5 }}
        viewport={{ once: true }}
        className="text-center mt-28 relative z-10"
      >
        <p className="text-gray-700 text-lg font-serif italic max-w-4xl mx-auto">
          "The difference between ordinary and extraordinary is that little
          extra."
        </p>
      </motion.div>
    </div>
  );
};

export default Luxury;
