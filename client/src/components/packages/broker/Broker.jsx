import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import BrokerInfo from "./Brokerinfo"; // Your updated BrokerInfo component

// --- Broker Packages Data (kept as-is for Broker tab) ---
const brokerPackages = [
  {
    title: "Expert Pro",
    subTitle: "Tier-I Verification & Account Management",
    features: [
      "Access to on-ground property verification in Tier-I cities",
      "Unlimited self-verification of properties",
      "Unique feature to showcase 3 properties in one listing",
      "Dedicated account manager for personalized support",
    ],
    tag: { label: "Recommended", bgColor: "bg-purple-600", isPrimary: true },
    borderColor: "border-purple-600",
  },
  {
    title: "Premier Value",
    subTitle: "Branding, Micro-Site, and Reusable Slots",
    features: [
      "Dedicated Agent Micro-Site",
      'Highlight your brand with "Housing Prime Agent" tag',
      "Reusable slots - allowing you to post multiple listings",
      "Unlimited self-verification of properties",
      "Access to on-ground property verification in Tier-I cities",
    ],
    tag: { label: "Premium", bgColor: "bg-indigo-600", isPrimary: false },
    borderColor: "border-indigo-600",
  },
  {
    title: "Audience Maximiser",
    subTitle: "Geo-Targeted Promotions & Partner Listings",
    features: [
      "Increase reach to potential buyers and tenants",
      "Showcase listings on partner platforms for higher engagement",
      "Geo-targeted promotions to local audience segments",
      "Boost brand awareness with display ads on high-traffic pages",
    ],
    tag: { label: "High Reach", bgColor: "bg-yellow-600", isPrimary: false },
    borderColor: "border-yellow-600",
  },
  {
    title: "Featured Agent",
    subTitle: "Platform-Backed Endorsement & Visibility",
    features: [
      "Get a dedicated ‘Featured Agent’ badge on all listings",
      "Appear in the top section of the ‘Find an Agent’ page",
      "Increased visibility for verified and active agents",
      "Enhanced credibility with platform-backed endorsement",
    ],
    tag: { label: "Featured", bgColor: "bg-pink-600", isPrimary: false },
    borderColor: "border-pink-600",
  },
  {
    title: "Spaceswala Select Starter",
    subTitle: "Essential Tools for New Brokers",
    features: [
      "Showcase your properties to attract more buyers and tenants",
      "Reusable slots - allowing you to post multiple listings",
      "Unlimited self-verification of properties",
      "Easily manage listings with a simple, user-friendly dashboard",
    ],
    tag: { label: "Starter", bgColor: "bg-gray-500", isPrimary: false },
    borderColor: "border-gray-500",
  },
  {
    title: "Spaceswala Shorts",
    subTitle: "Interactive Property Tour Videos",
    features: [
      "Interactive Property tour videos with AI-guided narration",
      "Custom scripts highlight key property features",
      "Engaging virtual experience for buyers",
      "Ideal for showcasing large or unique properties",
    ],
    tag: { label: "Video Tour", bgColor: "bg-purple-500", isPrimary: false },
    borderColor: "border-purple-500",
  },
  {
    title: "DigiLite",
    subTitle: "360-Degree Property Panorama",
    features: [
      "360 Degree panorama of the property (Content product)",
      "Platform integration with ad products driving user engagement",
      "Easy distribution and can be accessed anywhere and anytime",
    ],
    tag: { label: "360° View", bgColor: "bg-indigo-700", isPrimary: false },
    borderColor: "border-indigo-700",
  },
];

// --- Package Card Component ---
const PackageCard = ({ pkg }) => (
  <div
    className={`bg-white rounded-xl shadow-lg p-6 border-t-8 ${pkg.borderColor} flex flex-col h-full transition duration-300 hover:shadow-2xl hover:scale-[1.01]`}
  >
    <div className="flex-grow">
      {/* Tag */}
      <span
        className={`text-xs text-white px-3 py-1 rounded-full font-bold uppercase ${pkg.tag.bgColor}`}
      >
        {pkg.tag.label}
      </span>

      {/* Header */}
      <h3 className="text-2xl font-bold text-gray-900 mt-3">{pkg.title}</h3>
      <p className="text-sm text-gray-500 mb-5">{pkg.subTitle}</p>

      {/* Features List */}
      <div className="space-y-3 text-sm">
        {pkg.features.map((feature, i) => (
          <div key={i} className="flex items-start space-x-2 text-gray-700">
            <Check className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Action Buttons */}
    <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
      <button className="w-full font-semibold py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition duration-150 shadow-md">
        Request Pricing
      </button>
      <button className="w-full text-indigo-600 text-sm font-medium hover:text-indigo-800 transition duration-150 py-1">
        View Product Details
      </button>
      <button className="w-full text-gray-600 font-medium py-1 text-sm border-t pt-3">
        Call Customer Support
      </button>
    </div>
  </div>
);

// --- Carousel Component ---
const PackageCarousel = ({ packages, tabName }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.75;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center mb-10">
          <h3 className="text-4xl font-extrabold text-gray-900 text-center">
            {tabName} Packages & Features
          </h3>
        </div>

        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll("left")}
            className="hidden lg:block absolute left-[-20px] top-1/2 transform -translate-y-1/2 p-3 bg-white border border-gray-300 rounded-full shadow-lg z-10 hover:bg-gray-100 transition duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="hidden lg:block absolute right-[-20px] top-1/2 transform -translate-y-1/2 p-3 bg-white border border-gray-300 rounded-full shadow-lg z-10 hover:bg-gray-100 transition duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar"
            style={{ scrollbarWidth: "none" }}
          >
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 snap-start"
              >
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main BrokerPage Component ---
export default function BrokerPage() {
  const [activeTab, setActiveTab] = useState("broker");

  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] md:h-[70vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/63/89/88/638988c0e5e3b641fe107281301ef3b1.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
        <div className="relative z-10 px-4 md:px-12 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight">
            Elevate Your Real Estate Business with Spaceswala
          </h1>
          <p className="text-lg md:text-xl text-indigo-200 max-w-2xl">
            Access exclusive tools, high-visibility ad products, and priority
            features designed for top-tier brokers and developers.
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="bg-white sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-10 text-xl font-bold text-gray-700 pt-6">
            <button
              onClick={() => setActiveTab("broker")}
              className={`pb-3 transition duration-200 ${
                activeTab === "broker"
                  ? "text-indigo-600 border-b-4 border-indigo-600"
                  : "hover:text-gray-900"
              }`}
            >
              Broker Plans
            </button>
            <button
              onClick={() => setActiveTab("developer")}
              className={`pb-3 transition duration-200 ${
                activeTab === "developer"
                  ? "text-indigo-600 border-b-4 border-indigo-600"
                  : "hover:text-gray-900"
              }`}
            >
              Developer & Content
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-gray-50 py-10">
        {activeTab === "broker" && (
          <PackageCarousel packages={brokerPackages} tabName="Broker" />
        )}
        {activeTab === "developer" && (
          // Only show BrokerInfo component for Developer tab
          <BrokerInfo />
        )}
      </div>

      {/* Hide Scrollbar Style */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
