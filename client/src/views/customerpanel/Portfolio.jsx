import React, { useState, useEffect } from "react";
import { TrendingUp, DollarSign, Target, Zap, MapPin, Box, Home, ShoppingBag, BarChart } from "lucide-react";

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
  { month: "Jan", gain: 0.5, heightPercent: 25, isPositive: true },
  { month: "Feb", gain: 1.2, heightPercent: 60, isPositive: true },
  { month: "Mar", gain: 0.8, heightPercent: 40, isPositive: true },
  { month: "Apr", gain: 1.5, heightPercent: 75, isPositive: true },
  { month: "May", gain: -0.3, heightPercent: 15, isPositive: false }, // Negative value
  { month: "Jun", gain: 1.9, heightPercent: 95, isPositive: true },
  { month: "Jul", gain: 1.0, heightPercent: 50, isPositive: true },
  { month: "Aug", gain: 0.6, heightPercent: 30, isPositive: true },
];

const historicalGrowth = [
  { year: '2020', value: 100, label: '₹ 4.5 Cr' },
  { year: '2021', value: 110, label: '₹ 4.95 Cr' },
  { year: '2022', value: 125, label: '₹ 5.62 Cr' },
  { year: '2023', value: 135, label: '₹ 6.07 Cr' },
  { year: '2024', value: 150, label: '₹ 6.75 Cr' },
];

// --- Sub Components for Visualization ---

// 1. CSS Pie Chart Approximation (Donut Chart)
const AssetAllocationChart = ({ hasAnimated }) => {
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
    <div 
      className={`flex flex-col lg:flex-row items-center justify-between p-6 bg-white rounded-xl shadow-lg h-full transition duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: '200ms' }} // Delayed entry for the whole card
    >
      <div className="lg:w-1/2 w-full flex justify-center mb-6 lg:mb-0">
        <div 
          className="w-48 h-48 rounded-full shadow-inner relative transition-all duration-1000" 
          // The scale is animated to "grow" the chart on load
          style={{ 
            background: gradientValue, 
            transform: hasAnimated ? 'scale(1)' : 'scale(0.8)',
          }}
        >
          {/* Inner circle to make it a donut chart */}
          <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-gray-700">100%</span>
          </div>
        </div>
      </div>
      
      <div className="lg:w-1/2 w-full space-y-3">
        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-2">Portfolio Mix</h3>
        {assetAllocation.map((asset, index) => (
          <div key={asset.type} className={`flex items-center justify-between text-gray-700 transition duration-500`}
               style={{ opacity: hasAnimated ? 1 : 0, transitionDelay: `${400 + index * 100}ms` }}
          >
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

// 2. CSS Bar Chart for Monthly Performance - ENHANCED FOR ATTRACTIVENESS
const PerformanceChart = ({ hasAnimated }) => {
    
    // The zero line should be positioned to allow space for both positive and negative bars.
    // Based on the mock data (+1.9 max, -0.3 min), we'll set the zero line at 80% from the top (20% from the bottom)
    const zeroLinePosition = '80%'; // 80% down from the top of the h-48 container

    return (
        <div 
          className={`p-6 bg-white rounded-xl shadow-lg transition duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '300ms' }}
        >
            <h3 className="text-lg font-semibold text-gray-800 mb-6 border-b pb-2">Monthly Performance (YoY Change)</h3>
            
            {/* Chart Area Container */}
            <div className="flex justify-between items-end h-48 w-full relative pt-2">
                
                {/* Zero Line - Clearly marked at 0.0% */}
                <div 
                    className="absolute w-full border-t-2 border-dashed border-gray-400 z-10" 
                    style={{ top: zeroLinePosition }}
                ></div>
                <span className="absolute text-xs text-gray-500 -left-10" style={{ top: `calc(${zeroLinePosition} - 0.5rem)` }}>0.0%</span>
                
                {/* Y-Axis Labels (Mock, for context) */}
                <div className="absolute left-0 h-full flex flex-col justify-between text-xs text-gray-500 -ml-10 pr-2">
                    <span className="pt-2">Max</span>
                    <span style={{ position: 'absolute', top: '50%' }}>~1.0%</span>
                    <span className="pb-2">Min</span>
                </div>

                {/* Bars Container - positioned to the right of the Y-axis labels */}
                <div className="flex justify-around w-full h-full pl-6">
                    {monthlyPerformance.map((data, index) => {
                        const barColor = data.isPositive 
                            ? 'bg-gradient-to-t from-teal-400 to-teal-600'
                            : 'bg-gradient-to-t from-red-400 to-red-600';
                        
                        const barDirection = data.isPositive 
                            ? 'origin-bottom' // Positive bars grow up from the zero line
                            : 'origin-top';    // Negative bars grow down from the zero line

                        const barTopStyle = data.isPositive 
                            ? { bottom: `calc(100% - ${zeroLinePosition})` } // Bottom of bar aligns with zero line
                            : { top: zeroLinePosition }; // Top of bar aligns with zero line

                        const animationStyle = {
                            // ScaleY is set to 0 initially and 1 when hasAnimated is true
                            transform: hasAnimated ? 'scaleY(1)' : 'scaleY(0)',
                            transition: `transform 0.8s cubic-bezier(0.25, 1, 0.5, 1) ${400 + index * 100}ms, box-shadow 0.2s`,
                            height: `${data.heightPercent}%`
                        };

                        return (
                            <div 
                                key={data.month} 
                                className="flex flex-col items-center h-full w-1/8 group relative"
                            >
                                {/* The Bar */}
                                <div 
                                    className={`absolute w-6 rounded-t-lg rounded-b-lg shadow-lg hover:shadow-xl transition-all duration-300 ${barColor} ${barDirection} cursor-pointer`}
                                    style={{ ...barTopStyle, ...animationStyle }}
                                    // Make the negative bar round at the bottom, positive at the top
                                    onClick={() => console.log(`${data.month}: ${data.gain}%`)}
                                ></div>
                                
                                {/* Tooltip-like value above/below the bar */}
                                <span className={`absolute font-bold text-xs p-1 rounded-md transition duration-300 pointer-events-none 
                                  ${data.isPositive ? 'text-teal-700 -top-6' : 'text-red-700 -bottom-6'}
                                  ${hasAnimated ? 'opacity-100' : 'opacity-0'}`}
                                  style={{ transitionDelay: `${800 + index * 100}ms` }}
                                >
                                    {data.gain > 0 ? '+' : ''}{data.gain}%
                                </span>

                                {/* X-Axis Label */}
                                <span className="absolute bottom-[-2.5rem] text-sm text-gray-600">{data.month}</span>
                            </div>
                        );
                    })}
                </div>

            </div>
            <div className="h-6"></div> {/* Space for X-axis labels */}
        </div>
    );
};

// 3. Historical Growth Chart (SVG Line Drawing Animation)
const HistoricalGrowthChart = ({ hasAnimated }) => {
    // Normalization: Min value is 100, Max value is 150. Range is 50.
    const minValue = 100;
    const valueRange = 50;

    // 1. Normalize values to a 0-100 SVG viewbox scale (Y-axis is inverted: 0 is top, 100 is bottom)
    const normalizedData = historicalGrowth.map(data => ({
        ...data,
        // Calculate Y: (Value - Min) / Range * 100. Then invert (100 - Y)
        normalizedY: 100 - ((data.value - minValue) / valueRange) * 100 
    }));

    // 2. Generate SVG path 'd' attribute
    const pathD = normalizedData.map((data, index) => {
        const x = (index / (normalizedData.length - 1)) * 100; // X is spread evenly 0 to 100
        const command = index === 0 ? 'M' : 'L';
        return `${command}${x},${data.normalizedY}`;
    }).join('');

    // A sufficiently large number to act as the path length for animation
    const pathLength = 300; 

    return (
        <div 
            className={`p-6 bg-white rounded-xl shadow-lg transition duration-1000 my-12 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '600ms' }}
        >
            <h3 className="text-xl font-semibold text-gray-800 flex items-center mb-6 border-b pb-2">
                <BarChart size={20} className="mr-2 text-green-500"/> Historical Portfolio Growth (Index: 2020=100)
            </h3>
            
            <div className="relative w-full h-64">
                {/* Y-Axis Grid Lines (Simplified) */}
                <div className="absolute inset-0 border-l border-b border-gray-300">
                    <div className="absolute w-full border-t border-dashed border-gray-200" style={{ top: '20%' }}></div>
                    <div className="absolute w-full border-t border-dashed border-gray-200" style={{ top: '40%' }}></div>
                    <div className="absolute w-full border-t border-dashed border-gray-200" style={{ top: '60%' }}></div>
                    <div className="absolute w-full border-t border-dashed border-gray-200" style={{ top: '80%' }}></div>
                </div>

                {/* SVG for the Animated Line */}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute top-0 left-0">
                    <path 
                        d={pathD} 
                        fill="none" 
                        stroke="#0d9488" // Teal color
                        strokeWidth="1.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        // Line Drawing Animation
                        style={{
                            strokeDasharray: pathLength,
                            strokeDashoffset: hasAnimated ? 0 : pathLength,
                            transition: 'stroke-dashoffset 2s ease-out 800ms',
                        }}
                    />
                </svg>

                {/* Data Points and Labels */}
                {normalizedData.map((data, index) => {
                    const left = (index / (normalizedData.length - 1)) * 100;
                    const top = data.normalizedY;
                    return (
                        <div 
                            key={data.year} 
                            className={`absolute flex flex-col items-center transition-opacity duration-700`}
                            style={{ 
                                left: `calc(${left}%)`, 
                                top: `${top}%`,
                                transform: 'translate(-50%, -50%)',
                                transitionDelay: `${1500 + index * 100}ms`, // Delayed fade-in after line is drawn
                                opacity: hasAnimated ? 1 : 0
                            }}
                        >
                            {/* Value Label */}
                            <span className="absolute -top-6 text-xs font-bold text-gray-800 bg-white px-2 py-0.5 rounded-md shadow-sm border border-gray-200 whitespace-nowrap">
                                {data.label}
                            </span>
                            {/* Data Point Dot */}
                            <div className="w-3 h-3 bg-teal-600 rounded-full ring-4 ring-white shadow-md"></div>
                            {/* Year Label (X-Axis) */}
                            <span className="absolute bottom-[-2.5rem] text-sm text-gray-500 whitespace-nowrap">
                                {data.year}
                            </span>
                        </div>
                    );
                })}
            </div>
            {/* Legend/Context */}
            <div className="text-xs text-gray-500 pt-10 mt-2 text-center">
                The **150** index value in **2024** indicates a 50% appreciation from the 2020 base value of **100**.
            </div>
        </div>
    );
};


// 4. Diversification Card
const DiversificationCard = ({ hasAnimated }) => (
    <div 
      className={`p-6 bg-white rounded-xl shadow-lg space-y-4 transition duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: '400ms' }}
    >
        <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-4 border-b pb-2">
            <MapPin size={20} className="mr-2 text-indigo-500"/> Geographical Risk
        </h3>
        
        {geographicalDiversification.map((cityData, index) => (
            <div key={cityData.city}>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                    <span>{cityData.city}</span>
                    <span 
                       className="transition duration-500"
                       style={{ opacity: hasAnimated ? 1 : 0, transitionDelay: `${600 + index * 100}ms` }}
                    >
                      {cityData.percentage}%
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                        className="h-2.5 rounded-full bg-indigo-500 transition-all duration-1000" 
                        // Animate progress bar width from 0%
                        style={{ 
                          width: hasAnimated ? `${cityData.percentage}%` : '0%',
                          transitionDelay: `${500 + index * 100}ms`
                        }} 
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
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 50); // Small delay to ensure component is painted before animation starts

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen w-full font-sans">
      
      {/* Header */}
      <header 
        className={`mb-8 transition duration-700 ${hasAnimated ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
      >
        <h1 className="text-3xl font-bold text-gray-900">Portfolio Insights</h1>
        <p className="text-gray-500 mt-1">Detailed charts and analysis of your real estate investments and performance.</p>
      </header>

      {/* --- 1. Key Performance Indicators --- */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <TrendingUp size={20} className="mr-2 text-red-600"/> Performance Metrics
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {portfolioMetrics.map((metric, index) => (
          <div key={index} 
            className={`bg-white rounded-xl p-6 shadow-xl overflow-hidden border-l-4 ${metric.border} 
            transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl cursor-pointer group
            ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: `${index * 100}ms` }} // Staggered fade-up effect
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">{metric.label}</p>
              {React.cloneElement(metric.icon, { className: `${metric.color} transform transition-transform duration-300 group-hover:rotate-12` })}
            </div>
            <p className={`text-3xl font-extrabold ${metric.color}`}>{metric.value}</p>
          </div>
        ))}
      </div>

      {/* --- 2. Allocation & Performance Charts --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* Asset Allocation (Donut Chart) */}
        <div className="lg:col-span-1">
            <AssetAllocationChart hasAnimated={hasAnimated} />
        </div>
        
        {/* Monthly Performance (Bar Chart) - ENHANCED */}
        <div className="lg:col-span-2">
            <PerformanceChart hasAnimated={hasAnimated} />
        </div>
      </div>

      {/* --- 3. Historical Growth Chart (The Extra Feature!) --- */}
      <HistoricalGrowthChart hasAnimated={hasAnimated} />
      
      {/* --- 4. Risk & Diversification --- */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <Box size={20} className="mr-2 text-red-600"/> Risk and Diversification
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Geographical Diversification Card */}
        <DiversificationCard hasAnimated={hasAnimated} />

        {/* Next Steps / Recommendations Card */}
        <div 
          className={`p-6 bg-white rounded-xl shadow-lg space-y-4 border-t-4 border-teal-500 transition duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '700ms' }} // Further delayed entry
        >
            <h3 className="text-lg font-semibold text-gray-800">Portfolio Recommendations</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
                <li>Your exposure to **Commercial** property is currently low (10%). Consider allocating an additional **15-20%** for balanced growth.</li>
                <li>The **Pune, MH** market is showing high growth potential. Explore new listings in that region to improve geographical yield.</li>
                <li>Your current **Annualized Return (14.2%)** exceeds the regional average of 11.5%. Good job!</li>
            </ul>
            <button className="mt-4 px-4 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:scale-95">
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
