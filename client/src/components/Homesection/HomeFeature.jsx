import React from "react";
import {
  ShieldCheck,
  Zap,
  MapPin,
  MessageSquare,
  TrendingUp, // Changed icon for fresh look
} from "lucide-react";

/**
 * FeaturedAndCTA Component (Renamed Concept: Unified Premium Features)
 * Consolidates the best aspects of properties, features, and CTA into a single,
 * high-impact, full-width section with a clean, light theme.
 * Includes md:pl-28 class to account for the fixed left sidebar on desktop.
 */
const FeaturedAndCTA = () => {
  // Combined data for the most compelling features
  const unifiedFeatures = [
    {
      title: "Market Insight & Trends",
      desc: "Gain priority access to real-time market data and trend analysis to make informed investment decisions quickly.",
      icon: <TrendingUp size={32} className="text-teal-600" />,
    },
    {
      title: "Digital Transaction Streamlining",
      desc: "Our platform offers fully digital contract signing and escrow management for the fastest, most secure closing process.",
      icon: <Zap size={32} className="text-yellow-500" />,
    },
    {
      title: "Vetted Expert Consultation",
      desc: "Work exclusively with certified agents and legal professionals who meet our strict standards for ethics and expertise.",
      icon: <ShieldCheck size={32} className="text-blue-600" />,
    },
    {
      title: "Expansive Property Mapping",
      desc: "Explore a dynamic catalog of residential and commercial listings across all key global and local markets.",
      icon: <MapPin size={32} className="text-emerald-600" />,
    },
  ];

  return (
    <section className="w-full bg-white py-24 scroll-mt-28 min-h-screen flex items-center">
      {/* Added md:pl-28 for sidebar clearance */}
      <div className="max-w-7xl mx-auto px-6 w-full text-gray-900 md:pl-28 transition-all">
        {/* Title and Subtitle */}
        <div className="text-center mb-16">
          <p className="text-teal-600 font-semibold uppercase tracking-widest text-sm mb-2">
            Why Choose Us
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Your <span className="text-teal-600">Premium Advantage</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg">
            We deliver the highest standard in real estate by combining technology, speed, and trusted expertise.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {unifiedFeatures.map((item, i) => (
            <div
              key={i}
              // Card design: Clean white card, subtle shadow, light blue accent on hover
              className="group p-6 rounded-xl bg-gray-50 border border-gray-200 shadow-md hover:bg-white transition-all duration-300 transform hover:scale-[1.03] hover:shadow-xl hover:border-teal-500"
            >
              <div className="mb-4 text-teal-600 group-hover:text-teal-700 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => console.log('CTA Clicked: Initiate Contact')}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold bg-teal-600 text-white text-lg 
                       shadow-xl shadow-teal-500/40 hover:bg-teal-700 transform hover:scale-105 transition-all duration-300 ease-in-out"
          >
            Schedule a Consultation <MessageSquare size={20} />
          </button>
        </div>

        </div>
    </section>
  );
};

export default FeaturedAndCTA;
