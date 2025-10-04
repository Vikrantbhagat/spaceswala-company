import React, { useState, useEffect, useRef } from "react";
import { Home, KeyRound, DollarSign, TrendingUp, Search } from "lucide-react";
import spaceswalaLogo from "../../assets/home/spaceswalalogo.png"; // Your actual logo

const heroContent = {
  buy: "Find your dream home in the city you love.",
  rent: "Discover stylish, modern spaces for rent.",
  sell: "Showcase your property to thousands of buyers.",
  invest: "Grow your wealth with smart real estate investments.",
};

const tabs = [
  { key: "buy", label: "Buy", icon: <Home className="w-5 h-5" /> },
  { key: "rent", label: "Rent", icon: <KeyRound className="w-5 h-5" /> },
  { key: "sell", label: "Sell", icon: <DollarSign className="w-5 h-5" /> },
  { key: "invest", label: "Invest", icon: <TrendingUp className="w-5 h-5" /> },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState("buy");
  const [typedText, setTypedText] = useState("");
  const index = useRef(0);
  const contentRef = useRef(null);
  const logoContainerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const text = heroContent[activeTab];
  const speed = 40;

  // Typing effect
  useEffect(() => {
    index.current = 0;
    setTypedText("");
    if (contentRef.current) {
      contentRef.current.classList.remove("animate-fade-in");
      setTimeout(() => contentRef.current.classList.add("animate-fade-in"), 50);
    }
  }, [text]);

  useEffect(() => {
    if (index.current < text.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + text.charAt(index.current));
        index.current += 1;
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [text, typedText]);

  // Logo tilt effect
  useEffect(() => {
    const container = logoContainerRef.current;
    if (!container) return;
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const maxTilt = 5;
      const xRatio = (e.clientY - centerY) / (rect.height / 2);
      const yRatio = (e.clientX - centerX) / (rect.width / 2);
      setTilt({ x: -xRatio * maxTilt, y: yRatio * maxTilt });
    };
    const handleMouseLeave = () => setTilt({ x: 0, y: 0 });
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden font-sans text-white">
      
      {/* Animated Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://i.pinimg.com/1200x/9e/f1/11/9ef111ea11a298775e669746d2d6a180.jpg"
          alt="Real Estate Background"
          className="w-full h-full object-cover animate-bg-pan"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Main content */}
      <div ref={contentRef} className="relative z-10 max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16">
        
        {/* Left Section */}
        <div className="w-full md:w-3/5 text-left space-y-5 order-2 md:order-1 animate-fade-in pr-0 md:pr-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-lg">
            Unlock Your{" "}
            <span className="text-[#00BFFF]">
              {activeTab === "invest" ? "Future Growth" : "Next Home"}
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-lg font-light">
            {typedText}
            <span className="inline-block w-1 h-6 bg-[#00BFFF] ml-1 animate-blink" />
          </p>

          <button className="text-white border-2 border-[#00BFFF] hover:border-[#00FFFF] hover:text-white bg-[#0077B6] hover:bg-[#00BFFF] font-medium px-8 py-3 mt-4 text-base rounded-lg shadow-xl hover:shadow-[#00BFFF]/50 transition duration-300">
            START SEARCHING
          </button>

          {/* Search Input */}
          <div className="pt-10 space-y-5">
            <div className="flex bg-white rounded-xl shadow-2xl overflow-hidden max-w-md border border-white/20">
              <input
                type="text"
                placeholder={`Search ${activeTab} properties by location...`}
                className="w-full px-5 py-3 text-gray-700 focus:outline-none text-base"
              />
              <button className="bg-[#005A8C] hover:bg-[#0077B6] px-5 flex items-center justify-center text-white transition duration-300">
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-3 flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-md ${
                    activeTab === tab.key
                      ? "bg-[#00BFFF] text-white shadow-[0_0_10px_rgba(0,191,255,0.4)] transform scale-[1.05]"
                      : "bg-white/20 text-white hover:bg-white/30 hover:scale-[1.02]"
                  }`}
                >
                  {tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-2/5 order-1 md:order-2 mt-16 md:mt-0 flex items-center justify-center">
          <div 
            ref={logoContainerRef}
            className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[420px] lg:h-[420px] flex items-center justify-center transition-transform duration-500 ease-out"
            style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          >
            {/* Neon Glow Background Circle */}
            <div className="absolute w-full h-full rounded-full bg-gradient-to-tr from-[#00BFFF]/50 via-[#00FFFF]/40 to-[#7F00FF]/50 animate-pulse-slow blur-[50px] opacity-80"></div>

            {/* Rotating Outer Rings */}
            <div className="absolute w-full h-full rounded-full border-2 border-[#00BFFF] animate-rotate-slow opacity-60"></div>
            <div className="absolute w-[85%] h-[85%] rounded-full border-2 border-[#FF00FF] animate-rotate-slower opacity-50"></div>

            {/* Floating Property Icon/Logo */}
            <img
              src={spaceswalaLogo}
              alt="Spaceswala Logo"
              className="relative w-36 h-36 sm:w-40 sm:h-40 lg:w-48 lg:h-48 object-contain animate-scale-float shadow-xl shadow-[#00BFFF]/50"
            />

            {/* Fixed Hero Text */}
            <span className="absolute top-0 w-full pt-4 text-white text-sm sm:text-base md:text-lg font-bold text-center drop-shadow-[0_0_12px_cyan]">
              Find Your Space • Live Your Dream • Invest Smart
            </span>

            {/* Animated Floating Orbs */}
            <div className="absolute top-0 left-1/3 w-6 h-6 bg-[#00BFFF] rounded-full opacity-90 animate-floating-orb shadow-[0_0_20px_#00BFFF]"></div>
            <div className="absolute bottom-0 right-1/4 w-5 h-5 bg-[#FF00FF] rounded-full opacity-90 animate-floating-orb delay-2000 shadow-[0_0_20px_#FF00FF]"></div>
            <div className="absolute top-1/4 right-1/3 w-4 h-4 bg-[#00FFFF] rounded-full opacity-90 animate-floating-orb delay-4000 shadow-[0_0_20px_#00FFFF]"></div>
            <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-[#FFBF00] rounded-full opacity-80 animate-floating-orb delay-6000 shadow-[0_0_15px_#FFBF00]"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {0%,100%{opacity:1;}50%{opacity:0;}}
        @keyframes fadeIn {from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
        @keyframes pulseSlow {0%,100%{transform:scale(0.9);opacity:0.8;}50%{transform:scale(1.05);opacity:1;}}
        @keyframes rotateSlow {0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}
        @keyframes scaleFloat {0%,100%{transform:scale(1) translateY(0);}50%{transform:scale(0.95) translateY(-10px);}}
        @keyframes gentle-orb-drift {0%,100%{transform:translate(0,0) scale(1);opacity:0.8;}25%{transform:translate(10px,15px) scale(1.05);opacity:0.9;}50%{transform:translate(-10px,-15px) scale(0.98);opacity:0.7;}75%{transform:translate(5px,-10px) scale(1.02);opacity:0.85;}}
        @keyframes bgPan {0%{transform:scale(1) translate(0,0);}50%{transform:scale(1.05) translate(-10px,-10px);}100%{transform:scale(1) translate(0,0);}}
        .animate-blink{animation:blink 1s step-end infinite;}
        .animate-fade-in{animation:fadeIn 1s ease-out forwards;}
        .animate-pulse-slow{animation:pulseSlow 8s ease-in-out infinite alternate;}
        .animate-rotate-slow{animation:rotateSlow 30s linear infinite;}
        .animate-scale-float{animation:scaleFloat 7s ease-in-out infinite alternate;}
        .animate-gentle-orb-drift{animation:gentle-orb-drift 12s ease-in-out infinite alternate;}
        .animate-bg-pan{animation:bgPan 30s ease-in-out infinite;}
      `}</style>
    </section>
  );
}
