import React from "react";
import { Home, Users, MapPin, Box } from "lucide-react";

// Updated stats data with more descriptive icons
const statsData = [
    { icon: <Home size={32} />, value: "15K+", label: "Properties Listed" }, 
    { icon: <Users size={32} />, value: "10K+", label: "Happy Customers" },
    { icon: <MapPin size={32} />, value: "500+", label: "Global Reach" },
    { icon: <Box size={32} />, value: "250+", label: "Active Projects" },
];

const HomeStats = React.forwardRef((props, ref) => {
    return (
        <section
            ref={ref}
            // min-h-screen for full viewport height
            className="w-full bg-gray-900 py-20 min-h-screen flex flex-col items-center justify-center scroll-mt-20 md:pl-28 transition-all" 
        >
            <div className="max-w-7xl mx-auto px-6 w-full">
                
                {/* Header Section */}
                <div className="text-center mb-12"> 
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Our Global <span className="text-blue-500">Impact</span>
                    </h2>
                    <p className="text-lg text-gray-400 opacity-80 max-w-3xl mx-auto">
                        A decade of dedication, resulting in successful investments and fulfilled dreams across the globe.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                    {statsData.map((item, i) => (
                        <div 
                            key={i} 
                            // Standard attractive effect: Scale and Border/Shadow Change
                            className="relative bg-gray-800 rounded-2xl p-6 lg:p-8 flex flex-col items-center justify-center 
                                       text-center shadow-lg cursor-pointer group h-64
                                       transition-all duration-300 transform 
                                       hover:scale-[1.02] hover:shadow-2xl hover:bg-gray-700/80" 
                        >
                            
                            {/* Animated Bottom Border (Flash of color) */}
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 
                                            transition-transform duration-500 origin-center rounded-b-2xl">
                            </div>

                            {/* Icon Container - Now scales and changes color on hover */}
                            <div className="mb-4 transition-all duration-300 text-blue-500 group-hover:text-white">
                                {item.icon}
                            </div>
                            
                            {/* Value */}
                            <h4 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter transition-colors duration-300">
                                {item.value}
                            </h4>
                            
                            {/* Label */}
                            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mt-1 transition-colors duration-300 group-hover:text-gray-300">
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