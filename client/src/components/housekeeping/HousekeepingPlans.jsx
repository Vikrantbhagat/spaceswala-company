import React, { useState } from "react";
import { CheckCircle, Zap, Shield, Briefcase, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Use a placeholder function instead of a forbidden alert()
const handleBooking = (planName) => {
    console.log(`Booking request initiated for the plan: ${planName}. Opening external form...`);
};

// Simplified and corrected the structure for the background pulse animations
const BackgroundPulseAnimation = ({ delay }) => (
    <motion.div
        className="absolute w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        initial={{ opacity: 0 }}
        animate={{ 
            opacity: [0.2, 0.4, 0.2], 
            scale: [1, 1.1, 1], 
            rotate: [0, 30, 0] 
        }}
        transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: delay
        }}
    />
);

const corporateServicePlans = [
  {
    name: "Essential Hygiene & Soft Services",
    tagline: "Focused on daily cleanliness and staff support.",
    price: "₹35,000/month (Est.)",
    description: "Ideal for small to mid-sized offices needing reliable, core soft services.",
    features: [
      { text: "Daily Housekeeping & Janitorial Services", icon: CheckCircle },
      { text: "Pantry & Support Staff Provision", icon: CheckCircle },
      { text: "Routine Pest Control Management", icon: CheckCircle },
      { text: "Basic Maintenance Coordination", icon: Briefcase },
    ],
    extras: [
      "Dedicated On-site Supervisor (Part-time)",
      "Eco-friendly, Certified Cleaning Agents",
      "Monthly Hygiene Audit Report",
    ],
    button: "Get Quote",
    highlight: false,
    gradient: "from-green-50 to-blue-50",
    animation: "bounce",
    iconColor: "text-green-500",
    cardGradient: "bg-gradient-to-br from-white to-green-50"
  },
  {
    name: "Integrated Facility Management (IFM)",
    tagline: "Our comprehensive, 360° corporate solution.",
    price: "Custom Contract",
    description: "Full-spectrum integrated services, maximizing efficiency and minimizing vendor management.",
    features: [
      { text: "All Soft Services Included (Housekeeping, Pantry, Pest)", icon: CheckCircle },
      { text: "24/7 Security & Access Control (Guarding & CCTV)", icon: Shield },
      { text: "Planned Maintenance & Minor Repairs (MEP)", icon: Zap },
      { text: "Workspace Management & Space Planning Support", icon: Briefcase },
      { text: "Dedicated Account & FM Manager", icon: CheckCircle },
    ],
    extras: [
      "Proactive, Predictive Maintenance Scheduling",
      "Annual Facility Condition Assessment",
      "Scalable manpower across multiple sites",
    ],
    button: "Request Full Proposal",
    highlight: true,
    gradient: "from-teal-100 to-blue-200",
    animation: "pulse",
    iconColor: "text-teal-600",
    cardGradient: "bg-gradient-to-br from-teal-50 to-blue-100"
  },
  {
    name: "Advanced Security & Technical Services",
    tagline: "Protecting critical assets and infrastructure.",
    price: "₹65,000/month (Est.)",
    description: "Focuses on high-security environments and specialized technical maintenance needs.",
    features: [
      { text: "Trained Security Personnel & Patrolling", icon: Shield },
      { text: "CCTV Monitoring & Visitor Management", icon: Shield },
      { text: "HVAC, Electrical & Plumbing O&M", icon: Zap },
      { text: "Fire Safety Compliance & Emergency Response", icon: Zap },
    ],
    extras: [
      "Access to Emergency Technical Response Team",
      "Quarterly Security Audits & Vulnerability Assessment",
      "AMC Management for Critical Equipment",
    ],
    button: "Inquire Now",
    highlight: false,
    gradient: "from-purple-50 to-red-50",
    animation: "shake",
    iconColor: "text-purple-500",
    cardGradient: "bg-gradient-to-br from-white to-purple-50"
  },
  {
    name: "Enterprise Custom Solution",
    tagline: "Tailored multi-site, full-spectrum plans.",
    price: "Contact for Pricing",
    description: "Perfect for large corporations, campuses, or specialized industrial facilities with unique needs.",
    features: [
      { text: "Dedicated Corporate Account Manager", icon: CheckCircle },
      { text: "Full Customization of all 7 Service Lines", icon: Briefcase },
      { text: "Flexible Billing & Contract Duration", icon: CheckCircle },
      { text: "Integrated Technology & Reporting Dashboards", icon: Zap },
    ],
    extras: [
      "Global service standard adherence",
      "SLA-backed performance guarantees",
      "Volume discounts for multi-regional contracts",
    ],
    button: "Schedule Consultation",
    highlight: false,
    gradient: "from-orange-50 to-yellow-50",
    animation: "flip",
    iconColor: "text-orange-500",
    cardGradient: "bg-gradient-to-br from-white to-orange-50"
  },
];

const CorporateServicePlans = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const getPlanAnimation = (plan, isHovered) => {
    switch (plan.animation) {
      case "bounce":
        return {
          scale: isHovered ? 1.05 : 1,
          y: isHovered ? -8 : 0,
          transition: { type: "spring", stiffness: 400, damping: 10 }
        };
      case "pulse":
        return {
          scale: isHovered ? 1.04 : 1,
          y: isHovered ? -6 : 0,
          transition: { type: "spring", stiffness: 300, damping: 15 }
        };
      case "shake":
        return {
          scale: isHovered ? 1.03 : 1,
          y: isHovered ? -5 : 0,
          x: isHovered ? [0, -2, 2, -2, 2, 0] : 0,
          transition: { duration: 0.5 }
        };
      case "flip":
        return {
          scale: isHovered ? 1.04 : 1,
          y: isHovered ? -7 : 0,
          rotateY: isHovered ? 5 : 0,
          transition: { type: "spring", stiffness: 350, damping: 12 }
        };
      default:
        return {
          scale: isHovered ? 1.03 : 1,
          y: isHovered ? -5 : 0
        };
    }
  };

  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 font-sans min-h-screen">
      
      {/* Animated Background Elements (Corrected and Simplified) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 bg-blue-500 rounded-full" style={{ zIndex: 0 }}>
             <BackgroundPulseAnimation delay={0} />
        </div>
        <div className="absolute -bottom-40 -left-40 bg-teal-500 rounded-full" style={{ zIndex: 0 }}>
             <BackgroundPulseAnimation delay={2} />
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-500 rounded-full" style={{ zIndex: 0 }}>
             <BackgroundPulseAnimation delay={4} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Animated Header */}
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-8"
        >
            <motion.h2 
                className="text-2xl lg:text-3xl font-light mb-3 tracking-tight px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 via-teal-500 to-purple-600 text-white shadow-xl inline-block"
                whileHover={{ 
                    scale: 1.01,
                    boxShadow: "0 15px 25px -8px rgba(0, 0, 0, 0.4)"
                }}
            >
                Integrated Corporate Service Plans
            </motion.h2>
            
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="text-base md:text-lg text-blue-100 mt-4 max-w-2xl mx-auto font-light"
            >
                Choose a comprehensive solution that covers all your non-core operations, 
                including Facility Management, Housekeeping, Security, and Maintenance.
            </motion.p>
        </motion.div>

        {/* Animated Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {corporateServicePlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              // ✅ CORRECTION: Removed redundant getPlanAnimation call from animate prop
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
              }}
              transition={{ 
                delay: index * 0.15,
                duration: 0.5,
                type: "spring",
                stiffness: 200
              }}
              // ✅ This prop handles the hover effect animation entirely
              whileHover={getPlanAnimation(plan, true)}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setHoveredPlan(index)}
              onHoverEnd={() => setHoveredPlan(null)}
              className={`rounded-2xl shadow-2xl cursor-pointer transition-all duration-500 p-6 flex flex-col justify-between h-full relative overflow-hidden backdrop-blur-sm ${
                plan.highlight 
                  ? "ring-4 ring-teal-400 ring-opacity-60 shadow-2xl" 
                  : "border border-blue-200 border-opacity-20"
              } ${plan.cardGradient}`}
              onClick={() => setSelectedPlan(plan)}
            >
              {/* Animated Background Gradient on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 transition-opacity duration-500`}
                whileHover={{ opacity: 0.3 }}
              />
              
              {/* Floating Particles (Ensure z-index is lower than content) */}
              <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 5 }}>
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
                    animate={{
                      y: [0, -20, 0],
                      x: [0, 10, 0],
                      opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${10 + i * 25}%`,
                    }}
                  />
                ))}
              </div>
              
              {/* Content (Ensure z-index is higher than background/particles) */}
              <div className="relative z-10 flex-grow">
                {plan.highlight && (
                  <motion.div 
                    className="absolute top-0 right-0 -mt-2 -mr-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 3 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    RECOMMENDED
                  </motion.div>
                )}

                <motion.h3 
                  className="text-lg font-bold text-gray-800 mb-2 leading-tight"
                  whileHover={{ color: plan.iconColor }}
                >
                  {plan.name}
                </motion.h3>
                
                <p className="text-teal-600 text-xs mb-3 font-semibold">{plan.tagline}</p>
                
                <motion.h4 
                  className="text-xl font-extrabold text-teal-700 mb-2"
                  whileHover={{ scale: 1.05 }}
                >
                  {plan.price}
                </motion.h4>
                
                <p className="text-gray-600 text-xs mb-4 min-h-[40px] leading-relaxed">
                  {plan.description}
                </p>

                <ul className="space-y-2 text-left">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex items-start text-gray-700 text-xs leading-tight"
                      whileHover={{ x: 5 }}
                    >
                      <feature.icon className={`${plan.iconColor} w-4 h-4 mr-2 mt-0.5 flex-shrink-0`} />
                      {feature.text}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  // Use a slightly darker gradient on hover for better contrast
                  background: plan.highlight ? "linear-gradient(135deg, #0d9488, #0891b2)" : "#d1d5db"
                }}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 mt-6 w-full py-3 rounded-lg font-bold uppercase tracking-wider transition-all duration-300 shadow-lg text-xs ${
                  plan.highlight
                    ? "bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:shadow-xl"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
                onClick={(e) => { e.stopPropagation(); setSelectedPlan(plan); }}
              >
                {plan.button}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Section - Clean White */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16 p-8 rounded-2xl bg-white shadow-xl border border-gray-100"
        >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Why Choose Our Corporate Plans?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div 
                    className="text-center p-6 border-2 border-teal-100 rounded-xl hover:border-teal-300 hover:bg-teal-50 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="text-3xl font-bold text-teal-600 mb-2">500+</div>
                    <div className="text-gray-600 font-medium">Businesses Served</div>
                    <p className="text-xs text-gray-500 mt-2">Trusted by companies nationwide</p>
                </motion.div>
                <motion.div 
                    className="text-center p-6 border-2 border-blue-100 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                    <div className="text-gray-600 font-medium">Support Available</div>
                    <p className="text-xs text-gray-500 mt-2">Round-the-clock assistance</p>
                </motion.div>
                <motion.div 
                    className="text-center p-6 border-2 border-purple-100 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
                    <div className="text-gray-600 font-medium">Client Satisfaction</div>
                    <p className="text-xs text-gray-500 mt-2">Proven track record</p>
                </motion.div>
            </div>
        </motion.div>

        {/* Enhanced Popup Modal (Code remains correct and highly functional) */}
        <AnimatePresence>
          {selectedPlan && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl max-w-2xl w-full mx-auto relative overflow-hidden border-4 border-teal-400"
                initial={{ 
                  scale: 0.8, 
                  opacity: 0, 
                  y: 50,
                  rotateX: 15 
                }}
                animate={{ 
                  scale: 1, 
                  opacity: 1, 
                  y: 0,
                  rotateX: 0 
                }}
                exit={{ 
                  scale: 0.8, 
                  opacity: 0, 
                  y: -50,
                  rotateX: -15 
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                  duration: 0.5
                }}
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                {/* Modal Header with Gradient */}
                <div className="bg-gradient-to-r from-teal-500 to-blue-500 p-6 text-white">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <motion.h3 
                        className="text-xl font-bold mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {selectedPlan.name}
                      </motion.h3>
                      <motion.p 
                        className="text-teal-100 text-sm font-semibold"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        {selectedPlan.tagline}
                      </motion.p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedPlan(null)}
                      className="text-white hover:text-teal-200 transition ml-4"
                    >
                      <X size={24} />
                    </motion.button>
                  </div>
                  <motion.h4 
                    className="text-2xl font-extrabold mt-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {selectedPlan.price}
                  </motion.h4>
                </div>

                {/* Modal Content */}
                <div className="p-6 max-h-96 overflow-y-auto">
                  <motion.p 
                    className="text-sm text-gray-600 mb-6 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {selectedPlan.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h5 className="font-bold text-gray-800 mb-3 text-sm">Key Services Included:</h5>
                    <ul className="space-y-2 mb-6 text-left">
                      {selectedPlan.features.map((f, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + (i * 0.1) }}
                          className="flex items-start text-sm text-gray-700 leading-tight"
                        >
                          <CheckCircle className="text-green-500 w-4 h-4 mr-3 mt-0.5 flex-shrink-0" />
                          {f.text}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <h5 className="font-bold text-gray-800 mb-3 text-sm">
                      Contract Advantages:
                    </h5>
                    <ul className="space-y-2 text-left text-sm text-gray-600 list-disc ml-5 leading-relaxed">
                      {selectedPlan.extras?.map((e, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.9 + (i * 0.1) }}
                        >
                          {e}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-gray-200">
                  <motion.button
                    onClick={() => { handleBooking(selectedPlan.name); setSelectedPlan(null); }}
                    whileHover={{ 
                      scale: 1.03,
                      boxShadow: "0 10px 25px -5px rgba(13, 148, 136, 0.4)"
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white py-3 rounded-xl font-bold hover:from-teal-600 hover:to-blue-600 transition-all duration-300 shadow-lg text-sm uppercase tracking-wide"
                  >
                    {selectedPlan.button}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CorporateServicePlans;