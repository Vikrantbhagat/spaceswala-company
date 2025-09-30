import React from "react";
import { TrendingUp, DollarSign, Target, Zap, MapPin, Box, Home, ShoppingBag } from "lucide-react";

// --- Mock Portfolio Data ---
const portfolioMetrics = [
  { label: "Total Return (Lifetime)", value: "+₹ 92.5 Lac", icon: <TrendingUp size={24} />, color: "text-green-600", border: "border-green-500" },
  { label: "Annualized Return (Last 12 Mo)", value: "14.2% p.a.", icon: <Target size={24} />, color: "text-blue-600", border: "border-blue-500" },
  { label: "Total Invested Capital", value: "₹ 6.5 Cr", icon: <DollarSign size={24} />, color: "text-purple-600", border: "border-purple-500" },
  { label: "Current Rental Yield", value: "4.8%", icon: <Zap size={24} />, color: "text-yellow-600", border: "border-yellow-500" },
];

const assetAllocation = [
  { type: "Apartment", value: 45, color: "#3b82f6", icon: <Box size={16} /> }, // blue-500
  { type: "Row House", value: 30, color: "#14b8a6", icon: <Home size={16} /> }, // teal-500
  { type: "Plot", value: 15, color: "#f59e0b", icon: <MapPin size={16} /> }, // amber-500
  { type: "Commercial", value: 10, color: "#ef4444", icon: <ShoppingBag size={16} /> }, // red-500
];

const geographicalDiversification = [
    { city: "Mumbai, MH", percentage: 50 },
    { city: "Bangalore, KA", percentage: 30 },
    { city: "Gurgaon, HR", percentage: 20 },
];

const monthlyPerformance = [
  { month: "Jan", gain: 0.5, height: "h-1/5", color: "bg-gray-300", trend: "" },
  { month: "Feb", gain: 1.2, height: "h-3/5", color: "bg-teal-500", trend: "↑" },
  { month: "Mar", gain: 0.8, height: "h-2/5", color: "bg-teal-500", trend: "↑" },
  { month: "Apr", gain: 1.5, height: "h-4/5", color: "bg-teal-500", trend: "↑" },
  { month: "May", gain: -0.3, height: "h-1/5", color: "bg-red-500", trend: "↓" },
  { month: "Jun", gain: 1.9, height: "h-full", color: "bg-teal-500", trend: "↑" },
  { month: "Jul", gain: 1.0, height: "h-3/5", color: "bg-teal-500", trend: "↑" },
  { month: "Aug", gain: 0.6, height: "h-2/5", color: "bg-teal-500", trend: "↑" },
];

// --- Sub Components for Visualization ---

// 1. CSS Pie Chart Approximation (Donut Chart)
const AssetAllocationChart = () => {
  // Calculate total percentage for CSS conic-gradient
  let gradientValue = "conic-gradient(";
  let start = 0;
  assetAllocation.forEach((asset, index) => {
    const end = start + asset.value;
    gradientValue += `${asset.color} ${start}% ${end}%${index < assetAllocation.length - 1 ? ', ' : ''}`;
    start = end;
  });
  gradientValue += ")";

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between p-6 bg-white rounded-xl shadow-lg h-full">
      <div className="lg:w-1/2 w-full flex justify-center mb-6 lg:mb-0">
        <div 
          className="w-48 h-48 rounded-full shadow-inner relative" 
          style={{ background: gradientValue }}
        >
          {/* Inner circle to make it a donut chart */}
          <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-gray-700">100%</span>
          </div>
        </div>
      </div>
      
      <div className="lg:w-1/2 w-full space-y-3">
        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-2">Portfolio Mix</h3>
        {assetAllocation.map((asset) => (
          <div key={asset.type} className="flex items-center justify-between text-gray-700">
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: asset.color }}></span>
              <span className="font-medium">{asset.type}</span>
            </div>
            <span className="font-bold">{asset.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. CSS Bar Chart for Monthly Performance
const PerformanceChart = () => (
    <div className="p-6 bg-white rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-6 border-b pb-2">Monthly Performance (YoY Change)</h3>
        <div className="flex justify-between items-end h-48 w-full border-b border-l border-gray-300 pr-2 pt-2">
            
            {/* Y-Axis labels (Mock) */}
            <div className="absolute left-0 h-48 flex flex-col justify-between text-xs text-gray-500 -ml-4">
                <span>2.0%</span>
                <span>1.0%</span>
                <span>0.0%</span>
                <span>-0.5%</span>
            </div>

            {monthlyPerformance.map((data, index) => (
                <div key={index} className="flex flex-col items-center h-full w-1/6 group relative">
                    {/* The Bar */}
                    <div 
                        className={`w-4 md:w-6 rounded-t-lg transition-all duration-700 ${data.color}`}
                        style={{ height: data.height }}
                    ></div>
                    
                    {/* Tooltip-like value above the bar */}
                    <span className={`text-xs font-bold mt-1 ${data.trend === '↑' ? 'text-teal-600' : data.trend === '↓' ? 'text-red-600' : 'text-gray-500'}`}>
                        {data.gain > 0 ? '+' : ''}{data.gain}%
                    </span>

                    {/* X-Axis Label */}
                    <span className="absolute bottom-0 text-xs text-gray-600 translate-y-5">{data.month}</span>
                </div>
            ))}
        </div>
    </div>
);

// 3. Diversification Card
const DiversificationCard = () => (
    <div className="p-6 bg-white rounded-xl shadow-lg space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-4 border-b pb-2">
            <MapPin size={20} className="mr-2 text-indigo-500"/> Geographical Risk
        </h3>
        
        {geographicalDiversification.map((cityData) => (
            <div key={cityData.city}>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                    <span>{cityData.city}</span>
                    <span>{cityData.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                        className="h-2.5 rounded-full bg-indigo-500 transition-all duration-1000" 
                        style={{ width: `${cityData.percentage}%` }}
                    ></div>
                </div>
            </div>
        ))}
        
        <p className="text-xs text-gray-500 pt-3">
            Your investments show good regional diversity, reducing localized market risk.
        </p>
    </div>
);


// --- Main Portfolio Component ---
export default function Portfolio() {
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen w-full">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Portfolio Insights</h1>
        <p className="text-gray-500 mt-1">Detailed charts and analysis of your real estate investments and performance.</p>
      </header>

      {/* --- 1. Key Performance Indicators --- */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <TrendingUp size={20} className="mr-2 text-red-600"/> Performance Metrics
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {portfolioMetrics.map((metric, index) => (
          <div key={index} className={`bg-white rounded-xl p-6 shadow-xl overflow-hidden border-l-4 ${metric.border}`}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">{metric.label}</p>
              {React.cloneElement(metric.icon, { className: metric.color })}
            </div>
            <p className={`text-3xl font-extrabold ${metric.color}`}>{metric.value}</p>
          </div>
        ))}
      </div>

      {/* --- 2. Allocation & Performance Charts --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* Asset Allocation (Donut Chart) - Takes 1/3 space on large screens */}
        <div className="lg:col-span-1">
            <AssetAllocationChart />
        </div>
        
        {/* Monthly Performance (Bar Chart) - Takes 2/3 space on large screens */}
        <div className="lg:col-span-2">
            <PerformanceChart />
        </div>
      </div>
      
      {/* --- 3. Risk & Diversification --- */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <Box size={20} className="mr-2 text-red-600"/> Risk and Diversification
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Geographical Diversification Card */}
        <DiversificationCard />

        {/* Next Steps / Recommendations Card */}
        <div className="p-6 bg-white rounded-xl shadow-lg space-y-4 border-t-4 border-teal-500">
            <h3 className="text-lg font-semibold text-gray-800">Portfolio Recommendations</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
                <li>Your exposure to **Commercial** property is currently low (10%). Consider allocating an additional **15-20%** for balanced growth.</li>
                <li>The **Pune, MH** market is showing high growth potential. Explore new listings in that region to improve geographical yield.</li>
                <li>Your current **Annualized Return (14.2%)** exceeds the regional average of 11.5%. Good job!</li>
            </ul>
            <button className="mt-4 px-4 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors shadow-md">
                View Recommended Listings
            </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-xs py-4 mt-12 border-t border-gray-200">
          Analytics Powered by Spaceswala Data Engine.
      </footer>
    </div>
  );
}
