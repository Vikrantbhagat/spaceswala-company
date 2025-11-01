// src/components/WhyChooseUsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle, Recycle, Zap } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const WhyChooseUsSection = () => {
  // Define the common Tailwind classes for the Indigo-Purple Gradient Text
  const gradientTextClass = "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600";

  return (
    // Updated Background Gradient
    <section className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
      <div className="max-w-6xl mx-auto text-center px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          {/* 🌟 WHY CHOOSE US TAG WITH GRADIENT TEXT */}
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <Award className="h-4 w-4 text-indigo-900" /> {/* Icon color adjusted */}
            <span className={`font-semibold text-sm ${gradientTextClass}`}>
              WHY CHOOSE US
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-gray-600 mb-6">
            The <span className={`font-light ${gradientTextClass}`}>Spaceswala</span> Difference
          </h2>
          
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            We go beyond cleaning to deliver an exceptional experience that keeps our customers coming back
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
        >
          {[
            {
              icon: <ShieldCheck className="h-12 w-12 text-white" />,
              bg: "from-blue-500 to-cyan-400",
              title: "Verified Professionals",
              text: "Background-checked, trained cleaners with 5+ years of experience",
              stats: "500+ Experts"
            },
            {
              icon: <CheckCircle className="h-12 w-12 text-white" />,
              bg: "from-green-500 to-emerald-400",
              title: "100% Satisfaction",
              text: "We don't stop until you're completely happy with our service",
              stats: "99% Happy Clients"
            },
            {
              icon: <Recycle className="h-12 w-12 text-white" />,
              bg: "from-purple-500 to-pink-500",
              title: "Eco-Friendly Products",
              text: "Safe, non-toxic cleaning solutions for your family and pets",
              stats: "Eco Safe"
            },
            {
              icon: <Zap className="h-12 w-12 text-white" />,
              bg: "from-orange-500 to-yellow-400",
              title: "Quick Response",
              text: "Book same-day service and get instant confirmation",
              stats: "15 Min Response"
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)"
              }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all group"
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.bg} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.text}
              </p>
              <div className="bg-gray-50 rounded-lg py-2 px-4 inline-block">
                <span className="text-sm font-semibold text-gray-700">
                  {feature.stats}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;