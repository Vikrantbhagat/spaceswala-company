import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Zap, Palette, DollarSign, CheckCircle } from 'lucide-react';

const features = [
  { 
    icon: Layout, 
    title: "Space Planning", 
    description: "Perfecting layout, flow, and ergonomics to maximize utility and create harmonious living spaces.",
    benefits: ["Optimal room flow", "Ergonomic design", "Space optimization"],
    hoverBgClass: "hover:bg-blue-50"
  },
  { 
    icon: Zap, 
    title: "3D Visualization", 
    description: "See your personalized design concept come to life with realistic 3D renderings before any construction begins.",
    benefits: ["Realistic previews", "Easy modifications", "No surprises"],
    hoverBgClass: "hover:bg-green-50"
  },
  { 
    icon: Palette, 
    title: "Material Curation", 
    description: "Selecting quality, budget-friendly materials and stylish finishes that match your aesthetic and lifestyle.",
    benefits: ["Quality materials", "Budget options", "Style matching"],
    hoverBgClass: "hover:bg-purple-50"
  },
  { 
    icon: DollarSign, 
    title: "Budget Optimization", 
    description: "Value-driven design ensuring high impact without overspending. We maximize your investment in every detail.",
    benefits: ["Cost tracking", "Value focus", "No hidden costs"],
    hoverBgClass: "hover:bg-yellow-50"
  },
];

const ServicesSection = () => {
  return (
    <section className="py-14 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900 mb-4 sm:mb-6">
            Comprehensive <span className="text-blue-600 font-semibold">Architectural </span> Solutions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Comprehensive interior design solutions, expertly tailored to harmonize with your space,
            reflect your unique style, and respect your budget.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className={`group relative bg-white rounded-2xl shadow-md sm:shadow-lg hover:shadow-xl 
                          transition-all duration-300 transform hover:-translate-y-2 
                          border border-gray-100 overflow-hidden hover:border-orange-300 
                          ${feature.hoverBgClass}`}
            >
              {/* Accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-red-500 
                              group-hover:h-1.5 group-hover:from-orange-500 group-hover:to-red-600 transition-all duration-300"></div>

              <div className="p-6 sm:p-7">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-orange-50 rounded-full mb-5 sm:mb-6 
                                group-hover:bg-orange-500 transition-colors duration-300 shadow-inner group-hover:shadow-md">
                  <feature.icon className="h-7 w-7 sm:h-8 sm:w-8 text-orange-600 group-hover:text-white transition-colors duration-300" strokeWidth={2.5} />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-orange-600 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 mb-4 sm:mb-5 leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-orange-500 mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
