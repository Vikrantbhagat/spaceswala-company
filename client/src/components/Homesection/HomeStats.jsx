import React from "react";
import { motion } from "framer-motion";
import { Home, Users, MapPin, Box } from "lucide-react";

const statsData = [
  { icon: <Home size={32} />, value: "15K+", label: "Properties Listed" },
  { icon: <Users size={32} />, value: "10K+", label: "Happy Customers" },
  { icon: <MapPin size={32} />, value: "500+", label: "Global Reach" },
  { icon: <Box size={32} />, value: "250+", label: "Active Projects" },
];

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

const HomeStats = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      className="w-full bg-gradient-to-br from-indigo-900 via-gray-900 to-black min-h-screen flex flex-col items-center justify-center py-24 md:pl-28"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* --- Header Section --- */}
        <motion.div
          className="text-center mb-20 relative"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* 🔵 Animated Blue Line Above Heading */}
          <motion.div
            className="mx-auto mb-6 h-1 bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-400 rounded-full w-0"
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-snug">
            Maximizing{" "}
            <span className="text-amber-400 font-extrabold">Value</span> with
            <br className="hidden md:block" /> Good Corporate Governance
          </h2>

          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            We build sustainable growth through rigorous governance, transparency, and
            a global commitment to excellence. Discover our proven track record.
          </p>
        </motion.div>

        {/* --- Image & Stats Section --- */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* --- Left Image Card --- */}
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-3xl shadow-amber-900/50 group transition-transform duration-500 hover:scale-[1.02]"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <img
              src="https://i.pinimg.com/1200x/d3/5b/97/d35b970152b60202b3b72c70ed8e50c3.jpg"
              alt="Corporate Building"
              className="w-full h-[480px] object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
            {/* Text Overlay */}
            <div className="absolute bottom-8 left-8 text-white">
              <p className="uppercase text-amber-400 font-semibold text-sm mb-2 tracking-widest">
                Our Focus
              </p>
              <h3 className="text-3xl md:text-4xl font-bold drop-shadow-lg">
                Integrated Annual Report 2025
              </h3>
            </div>
          </motion.div>

          {/* --- Right Stats Section --- */}
          <motion.div
            className="grid grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {statsData.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-800/30 backdrop-blur-lg rounded-3xl border border-gray-700/50 p-8 flex flex-col items-center text-center 
                           transition-all duration-300 transform hover:shadow-amber-500/30 hover:shadow-2xl hover:scale-[1.05] hover:border-amber-500/50"
              >
                <div className="text-amber-400 mb-4">{item.icon}</div>
                <h4 className="text-5xl font-extrabold text-white mb-2 leading-none">
                  {item.value}
                </h4>
                <p className="text-base uppercase text-gray-400 tracking-widest">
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
