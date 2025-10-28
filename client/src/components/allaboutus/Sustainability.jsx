import React from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Droplets,
  Sun,
  Building2,
  Recycle, // Used for the abstract sticker
  Users,
  TreePine,
  Zap,
  Globe,
  Award,
} from "lucide-react";

// ... (Rest of the component code, including stats, practices, and variants, remains the same) ...

const stats = [
  { label: "Trees Planted", value: "5,000+", icon: <TreePine /> },
  { label: "Energy Saved", value: "30%", icon: <Zap /> },
  { label: "Solar Installations", value: "200+", icon: <Sun /> },
  { label: "Green Projects", value: "25+", icon: <Award /> },
];

const practices = [
  {
    icon: <Sun className="w-8 h-8 text-amber-500" />,
    title: "Renewable Energy",
    desc: "All our properties utilize solar panels, energy-efficient lighting, and renewable power sources to reduce carbon footprint.",
  },
  {
    icon: <Droplets className="w-8 h-8 text-blue-500" />,
    title: "Water Conservation",
    desc: "Rainwater harvesting, greywater recycling, and low-flow plumbing fixtures save thousands of litres annually.",
  },
  {
    icon: <Recycle className="w-8 h-8 text-indigo-500" />,
    title: "Sustainable Materials",
    desc: "We use recycled steel, eco-friendly concrete, and locally sourced materials to minimize environmental impact.",
  },
  {
    icon: <Building2 className="w-8 h-8 text-lime-600" />,
    title: "Smart Green Design",
    desc: "Our designs include cross ventilation, green roofs, and natural lighting to enhance efficiency and comfort.",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 10 },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Sustainability = () => {
  return (
    <div className="bg-gray-50 font-sans min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://i.pinimg.com/1200x/49/61/1d/49611dd69a02502836fdecb0b489401a.jpg')",
            opacity: 1,
          }}
        ></div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>

        {/* Increased hero section height here (py-48) */}
        <div className="relative max-w-7xl mx-auto py-48 px-6 md:px-12 text-center text-white">
          <motion.h1
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-semibold mb-4 leading-tight text-shadow-lg"
          >
            Building a <span className="text-emerald-300">Greener</span> Future
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-2xl max-w-3xl mx-auto font-light mt-6"
          >
            At Spaceswala, sustainability isn’t an option — it’s a core commitment.
            We design eco-friendly communities that protect our planet for generations.
          </motion.p>

          {/* <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 15px rgba(16, 185, 129, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 bg-emerald-500 text-white font-semibold px-8 py-4 rounded-full text-lg shadow-2xl transition duration-300"
          >
            Our Impact Report <Zap className="inline-block w-5 h-5 ml-2" />
          </motion.button> */}
        </div>
      </section>

      {/* MISSION & VALUE PROPOSITION */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Leaf className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-gray-800">
              The Spaceswala Eco-Pledge
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              Our goal is to lead the real estate industry by integrating eco-conscious design,
              renewable energy, and responsible community development. Every structure we build is a step
              toward a cleaner, greener tomorrow, meeting the highest LEED standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-emerald-700 text-white shadow-inner">
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8 px-6 md:px-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-4 rounded-xl backdrop-blur-sm bg-white/10 border border-white/20"
            >
              <div className="flex justify-center mb-2 text-3xl text-emerald-300">
                {s.icon}
              </div>
              <h3 className="text-5xl font-semibold mb-1 drop-shadow-lg">
                {s.value}
              </h3>
              <p className="text-sm uppercase tracking-widest opacity-80">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PRACTICES SECTION */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-16 text-gray-800">
          Core Green Building Practices
        </h2>
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {practices.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                y: -5,
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)",
              }}
              className="bg-white shadow-xl rounded-2xl p-8 text-left border border-gray-200 transition duration-300 cursor-pointer hover:bg-emerald-50"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-full bg-emerald-100 mr-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-xl text-gray-900">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* COMMUNITY SECTION */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Users className="w-14 h-14 text-emerald-600 mx-auto mb-4 p-2 border-2 border-emerald-300 rounded-full" />
            <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-gray-800">
              Community & Social Impact
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-loose">
              Sustainability is also about people. We actively engage in eco-initiatives like tree plantations,
              clean-up drives, and sustainability awareness workshops. Together, we’re nurturing a community
              that values the planet as much as comfort and connection.
            </p>
            <Globe className="w-20 h-20 text-emerald-700 mx-auto animate-pulse" />
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION - Updated with Modern, Geometric Elements */}
      <section className="relative py-20 px-6 md:px-12 bg-green-900 text-white text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">
            Join Our Green Movement 🌱
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Looking for an eco-friendly home? Partner with Spaceswala and make
            sustainability your lifestyle without compromising quality.
          </p>
          {/* <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#d1fae5" }}
            whileTap={{ scale: 0.98 }}
            className="bg-emerald-300 text-green-900 font-semibold px-10 py-4 rounded-full text-lg shadow-2xl transition duration-300"
          >
            Explore Green Properties &rarr;
          </motion.button> */}
        </motion.div>

        {/* --- Modern, Geometric Elements --- */}
        
        {/* Abstract Top Left Corner Element (Recycle) */}
        <div className="absolute -top-16 -left-16 opacity-30 md:opacity-50">
          <Recycle className="w-40 h-40 text-emerald-400 rotate-45" strokeWidth={0.5} />
        </div>

        {/* Abstract Bottom Right Corner Element (Leaf - as a geometric shape) */}
        <div className="absolute -bottom-20 -right-20 opacity-30 md:opacity-50">
           <Leaf className="w-48 h-48 text-emerald-400 -rotate-45" strokeWidth={0.5} />
        </div>

        {/* Subtle Mesh/Grid Overlay - Adds an overall modern, digital texture */}
        <div 
          className="absolute inset-0 z-0 opacity-5" 
          style={{ 
            backgroundImage: "radial-gradient(#4ade80 0.5px, transparent 0.5px)",
            backgroundSize: "20px 20px",
          }}
        ></div>
        
        {/* --- End Modern, Geometric Elements --- */}
        
      </section>
    </div>
  );
};

export default Sustainability;