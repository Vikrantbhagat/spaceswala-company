import React from "react";
import { Home, Users, MapPin, Box } from "lucide-react";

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
      className="w-full bg-white min-h-screen flex flex-col items-center justify-center py-20 md:pl-28"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Header Section */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-tight">
            Maximizing <span className="text-blue-600 font-bold">Value</span> with
            <br className="hidden md:block" /> Good Corporate Governance
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Building trust and delivering results through transparency and
            excellence worldwide.
          </p>
        </div>

        {/* Image & Stats Section */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Image Card */}
          <div className="overflow-hidden rounded-3xl shadow-md group relative">
            <img
              src="https://i.pinimg.com/1200x/d3/5b/97/d35b970152b60202b3b72c70ed8e50c3.jpg"
              alt="Corporate Building"
              className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl md:text-3xl font-bold drop-shadow-lg">
                Integrated Annual Report 2025
              </h3>
            </div>
          </div>

          {/* Right Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            {statsData.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8 flex flex-col items-center text-center hover:shadow-lg transition-all"
              >
                <div className="text-blue-600 mb-3">{item.icon}</div>
                <h4 className="text-3xl font-bold text-gray-900 mb-1">
                  {item.value}
                </h4>
                <p className="text-sm uppercase text-gray-500 tracking-wide">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default HomeStats;
