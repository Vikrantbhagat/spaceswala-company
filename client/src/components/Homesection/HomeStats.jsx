import React from "react";
import { motion } from "framer-motion";
import { Home, Users, MapPin, Box } from "lucide-react";

// The data structure defining the key statistics
const statsData = [
  { icon: <Home size={28} />, value: "15K+", label: "Properties Listed" },
  { icon: <Users size={28} />, value: "10K+", label: "Happy Customers" },
  { icon: <MapPin size={28} />, value: "500+", label: "Global Reach" },
  { icon: <Box size={28} />, value: "250+", label: "Active Projects" },
];

// Animation Variants (Kept for smooth, classy entrance)
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 14 },
  },
};

const HomeStats = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      // Clean background: deep navy/slate with a subtle radial gradient for depth
      className="relative w-full bg-slate-950 min-h-screen flex flex-col items-center justify-center py-24 overflow-hidden"
    >
      {/* --- Subtle Radial Lighting Effect (Adds Classy Depth) --- */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ background: 'radial-gradient(circle at top right, rgba(63, 131, 248, 0.15), transparent 70%)' }}></div>
      <div className="absolute inset-0 z-0 opacity-10" style={{ background: 'radial-gradient(circle at bottom left, rgba(255, 204, 0, 0.15), transparent 70%)' }}></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* --- Header Section --- */}
        <motion.div
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* 🔸 Animated Accent Line */}
          <motion.div
            className="mx-auto mb-5 h-0.5 bg-gradient-to-r from-blue-400 via-gray-100 to-blue-400 rounded-full w-0"
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-snug tracking-tight">
            Our <span className="text-blue-400">Governance</span> is the
            Foundation of{" "}
            <span className="text-amber-400">Sustainable Growth</span>
          </h2>

          <p className="text-lg text-gray-400 max-w-4xl mx-auto font-light">
            We build trust through rigorous governance, transparency, and a global commitment to excellence, ensuring value for every stakeholder.
          </p>
        </motion.div>

        {/* --- Image & Stats Section --- */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* --- Left Image Card (Sleeker Presentation) --- */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {/* Clean, thick white frame for standard appeal */}
            <div className="absolute inset-0 border-4 border-white/10 rounded-3xl transform translate-x-3 translate-y-3 hidden lg:block"></div>
            
            <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-slate-800/80 group transition-transform duration-500 hover:scale-[1.01] z-10">
              <img
                src="https://i.pinimg.com/736x/1b/d2/4b/1bd24b0ba6dc7cc7395a78cc7ffe127b.jpg"
                alt="Corporate Building"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent"></div>
              
              {/* Text Overlay */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="uppercase text-amber-400 font-semibold text-xs mb-2 tracking-widest">
                  Integrated Strategy
                </p>
                <h3 className="text-2xl md:text-3xl font-bold drop-shadow-lg">
                  Access our Annual Governance Report
                </h3>
              </div>
            </div>
          </motion.div>

          {/* --- Right Stats Section (Polished Cards) --- */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {statsData.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-800/40 backdrop-blur-md rounded-xl border border-white/10 p-6 sm:p-8 flex flex-col items-center text-center cursor-pointer 
                           transition-all duration-300 transform hover:shadow-xl hover:shadow-blue-500/10 hover:scale-[1.05] hover:border-blue-500/50"
              >
                {/* Icon in a subtle, contained circle */}
                <div className="text-amber-400 mb-4 bg-gray-900/50 p-3 rounded-full border border-amber-500/30">
                  {item.icon}
                </div>
                
                <h4 className="text-4xl sm:text-5xl font-black text-white mb-1 leading-none">
                  {item.value}
                </h4>
                
                <p className="text-sm uppercase text-gray-400 tracking-widest font-medium">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

HomeStats.displayName = "HomeStats";

export default HomeStats;