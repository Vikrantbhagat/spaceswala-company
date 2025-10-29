import React from "react";
import { motion } from "framer-motion";
import { Home, Users, MapPin, Box } from "lucide-react";

// Stats data
const statsData = [
  { icon: <Home size={28} />, value: "15K+", label: "Properties Listed" },
  { icon: <Users size={28} />, value: "10K+", label: "Happy Customers" },
  { icon: <MapPin size={28} />, value: "500+", label: "Global Reach" },
  { icon: <Box size={28} />, value: "250+", label: "Active Projects" },
];

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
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
      className="relative w-full min-h-screen flex flex-col items-center justify-center py-24 overflow-hidden font-sans"
      style={{
        background:
          "linear-gradient(135deg, #3a1f04 0%, #a85500 25%, #cc7722 55%, #ffb347 85%, #ff8800 100%)",
      }}
    >
      {/* Glow Overlays */}
      <div
        className="absolute inset-0 z-0 opacity-25"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), transparent 70%)",
        }}
      ></div>
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at bottom left, rgba(80, 40, 0, 0.3), transparent 70%)",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="mx-auto mb-5 h-0.5 bg-gradient-to-r from-amber-500 via-yellow-200 to-orange-500 rounded-full w-0"
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4 leading-snug tracking-tight">
            Our{" "}
            <span className="text-yellow-200 font-semibold drop-shadow-md">
              Governance
            </span>{" "}
            is the Foundation of{" "}
            <span className="text-amber-400 font-semibold drop-shadow-md">
              Sustainable Growth
            </span>
          </h2>

          <p className="text-lg text-yellow-100/90 max-w-4xl mx-auto font-normal">
            We build trust through rigorous governance, transparency, and a
            global commitment to excellence, ensuring value for every
            stakeholder.
          </p>
        </motion.div>

        {/* Image & Stats Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="absolute inset-0 border-4 border-white/20 rounded-3xl transform translate-x-3 translate-y-3 hidden lg:block"></div>

            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-amber-900/60 group transition-transform duration-500 hover:scale-[1.02] z-10">
              <img
                src="https://i.pinimg.com/1200x/77/d7/18/77d718f3889e3bba59f1e3afba6b51d5.jpg"
                alt="Corporate Building"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="uppercase text-yellow-300 font-semibold text-xs mb-2 tracking-widest">
                  Integrated Strategy
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold drop-shadow-lg">
                  Access our Annual Governance Report
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Right Stats */}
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
                className="bg-white/80 backdrop-blur-lg rounded-xl border border-white/50 p-6 sm:p-8 flex flex-col items-center text-center cursor-pointer 
                           transition-all duration-300 transform hover:shadow-xl hover:shadow-amber-400/40 hover:scale-[1.05] hover:border-amber-400/70"
              >
                <div className="text-black mb-4 bg-amber-200 p-3 rounded-full border border-amber-600/40">
                  {item.icon}
                </div>
                <h4 className="text-4xl sm:text-5xl font-bold text-black mb-1 leading-none">
                  {item.value}
                </h4>
                <p className="text-sm uppercase text-gray-700 tracking-widest font-medium">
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
