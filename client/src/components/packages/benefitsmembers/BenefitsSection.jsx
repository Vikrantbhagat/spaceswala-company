import React from "react";
import { 
  Home, 
  Shield, 
  Users, 
  Star, 
  BarChart, 
  Check,
  IndianRupee,
  Building,
  Target,
  Zap,
  TrendingUp,
  HeartHandshake
} from "lucide-react";
import { motion } from "framer-motion";

const BenefitsSection = () => {
  const benefits = [
    { 
      icon: Building, 
      title: "Exclusive Property Access", 
      desc: "Get first access to premium listings and off-market opportunities before public release",
      features: ["Early bird access", "Off-market deals", "Verified listings", "Priority viewing"],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      delay: 0.1
    },
    { 
      icon: IndianRupee, 
      title: "Smart Savings", 
      desc: "Maximize your savings with exclusive discounts and special member-only pricing",
      features: ["Zero brokerage fees", "Cashback rewards", "Price protection", "Tax benefits"],
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      delay: 0.2
    },
    { 
      icon: BarChart, 
      title: "Market Intelligence", 
      desc: "Leverage advanced analytics and insights for smarter investment decisions",
      features: ["Price predictions", "Hotspot analysis", "ROI calculator", "Trend reports"],
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      delay: 0.3
    },
    { 
      icon: Shield, 
      title: "Secure Transactions", 
      desc: "Bank-grade security with legal support and escrow services for worry-free deals",
      features: ["Legal verification", "Escrow services", "Fraud protection", "Document safety"],
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      delay: 0.4
    },
    { 
      icon: Users, 
      title: "Elite Networking", 
      desc: "Connect with verified developers, investors, and industry leaders",
      features: ["VIP events", "Investor meets", "Expert sessions", "Community forum"],
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-50 to-purple-50",
      delay: 0.5
    },
    { 
      icon: Star, 
      title: "Personalized Service", 
      desc: "Dedicated relationship manager and AI-powered recommendations tailored for you",
      features: ["Personal advisor", "Smart matching", "24/7 support", "Custom alerts"],
      gradient: "from-yellow-500 to-amber-500",
      bgGradient: "from-yellow-50 to-amber-50",
      delay: 0.6
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative py-20 px-6 md:px-16 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/30">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* <motion.div
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 px-6 py-3 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Zap className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-semibold text-gray-700">Premium Member Benefits</span>
          </motion.div> */}
          
          <h2 className="text-4xl md:text-3xl lg:text-4xl font-light mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-blue-600">
            Why Choose{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              Spaceswala?
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover exclusive benefits designed to transform your real estate journey with 
            cutting-edge technology and personalized service
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group relative"
            >
              {/* Main Card */}
              <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:border-transparent group-hover:scale-105 group-hover:-translate-y-2 h-full flex flex-col overflow-hidden">
                
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.bgGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10`}></div>

                {/* Icon Container */}
                <div className={`w-16 h-16 bg-gradient-to-r ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-gray-800 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  {benefit.desc}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {benefit.features.map((feature, i) => (
                    <motion.li 
                      key={i}
                      className="flex items-center gap-3 text-gray-700"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + benefit.delay, duration: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <div className={`w-6 h-6 bg-gradient-to-r ${benefit.gradient} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Bottom Gradient Bar */}
                <div className={`w-full h-1 bg-gradient-to-r ${benefit.gradient} rounded-full mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-20`}></div>
                <div className="absolute inset-[2px] rounded-3xl bg-white -z-10"></div>
              </div>

              {/* Floating Elements */}
              <div className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r ${benefit.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className={`absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r ${benefit.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100`}></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm border border-gray-200 px-8 py-6 rounded-2xl shadow-lg"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <TrendingUp className="w-8 h-8 text-green-500" />
            <div className="text-left">
              <p className="font-semibold text-gray-900 text-lg">Ready to unlock these benefits?</p>
              <p className="text-gray-600">Join thousands of successful members today</p>
            </div>
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default BenefitsSection;