import React from "react";
// Importing Lucide icons directly for use in the component
import { Home, Users, MapPin, Box } from "lucide-react";

// Updated stats data with more descriptive icons
const statsData = [
  { icon: <Home size={28} />, value: "15K+", label: "Properties Listed" },
  { icon: <Users size={28} />, value: "10K+", label: "Happy Customers" },
  { icon: <MapPin size={28} />, value: "500+", label: "Global Reach" },
  { icon: <Box size={28} />, value: "250+", label: "Active Projects" },
];

const HomeStats = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      // Premium dark background for high contrast. Added md:pl-28 for sidebar clearance.
      className="w-full bg-gray-900 py-24 flex flex-col items-center scroll-mt-20 md:pl-28 transition-all" 
    >
      <div className="max-w-6xl w-full px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Our Global <span className="text-blue-500">Impact</span>
          </h2>
          <p className="text-lg text-gray-400 mt-3 max-w-3xl mx-auto">
            A decade of dedication, resulting in successful investments and fulfilled dreams across the globe.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {statsData.map((item, i) => (
            <div 
              key={i} 
              // Card design: Dark background, large padding, interactive shadow effect
              className="bg-gray-800 rounded-2xl p-6 lg:p-8 flex flex-col items-center justify-center 
                         text-center shadow-xl border-2 border-transparent 
                         transition-all duration-500 hover:border-blue-500 hover:shadow-blue-500/30"
            >
              {/* Icon Container */}
              <div className="mb-4 text-blue-500 transition-transform duration-300 hover:scale-110">
                {item.icon}
              </div>
              
              {/* Value - Massive and prominent */}
              <h4 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter">
                {item.value}
              </h4>
              
              {/* Label - Subtle, small, and uppercase */}
              <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default HomeStats;
