import React, { useState } from "react";

// Helper component to render the action buttons based on the image
const ActionButtons = () => (
  <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
    <button className="w-full text-indigo-600 text-sm font-medium hover:text-indigo-800 transition duration-150 py-1">
      View Demo Product
    </button>
    <button className="w-full border border-indigo-600 text-indigo-600 font-semibold py-2 rounded-lg hover:bg-indigo-50 transition duration-150">
      Call Customer Support
    </button>
    <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition duration-150 shadow-md">
      Request More Info
    </button>
  </div>
);

// Data for broker feature cards
const brokerPackages = [
  {
    title: "Expert Pro",
    borderColor: "border-purple-600",
    features: [
      "Access to on-ground property verification in Tier-I cities",
      "Unlimited self-verification of properties",
      "Unique feature to showcase 3 properties in one listing",
      "Dedicated account manager for personalized support",
    ],
    tag: { label: "Recommended", bgColor: "bg-blue-600" },
  },
  {
    title: "Expert",
    borderColor: "border-green-600",
    features: [
      "Access to on-ground property verification in Tier-I cities",
      "Unlimited self-verification of properties",
      "Unique feature to showcase 3 properties in one listing",
      "Priority support and faster listing approval",
    ],
    tag: { label: "Enhanced", bgColor: "bg-orange-500" },
  },
  {
    title: "Premier Value",
    borderColor: "border-blue-500",
    features: [
      "Reusable slots - allowing you to post multiple listings",
      'Highlight your brand with "Housing Prime Agent" tag',
      "Access to on-ground property verification in Tier-I cities",
      "Unlimited self-verification of properties",
      "Dedicated Agent Micro-Site",
    ],
    tag: { label: "Premium", bgColor: "bg-indigo-600" },
  },
  {
    title: "Spaceswala Select Starter",
    borderColor: "border-gray-500",
    features: [
      "Showcase your properties to attract more buyers and tenants",
      "Reusable slots - allowing you to post multiple listings",
      "Unlimited self-verification of properties",
      "Easily manage listings with a simple, user-friendly dashboard",
    ],
    tag: { label: "Starter", bgColor: "bg-gray-700" },
  },
  {
    title: "Audience Maximiser",
    borderColor: "border-yellow-500",
    features: [
      "Increase reach to potential buyers and tenants",
      "Showcase listings on partner platforms for higher engagement",
      "Geo-targeted promotions to local audience segments",
      "Boost brand awareness with display ads on high-traffic pages",
    ],
    tag: { label: "High Reach", bgColor: "bg-yellow-600" },
  },
  {
    title: "New Project Pinning",
    borderColor: "border-red-500",
    features: [
      "Pin your new project at the top of search results",
      "Gain priority visibility on relevant location searches",
      "Boost inquiries with highlighted project cards",
      "Ideal for developers launching new residential projects",
    ],
    tag: { label: "Priority", bgColor: "bg-red-600" },
  },
  {
    title: "Featured Agent",
    borderColor: "border-pink-500",
    features: [
      "Get a dedicated ‘Featured Agent’ badge on all listings",
      "Appear in the top section of the ‘Find an Agent’ page",
      "Increased visibility for verified and active agents",
      "Enhanced credibility with platform-backed endorsement",
    ],
    tag: { label: "Featured", bgColor: "bg-pink-600" },
  },
  {
    title: "New Project Highlight",
    borderColor: "border-teal-500",
    features: [
      "Highlight your new project with premium visuals and banners",
      "Feature placement on the homepage under ‘Top Projects’",
      "Increased traffic through cross-platform marketing",
      "Great for builders and developers looking to scale visibility",
    ],
    tag: { label: "Highlight", bgColor: "bg-teal-600" },
  },

  {
    title: " Spaceswala Shorts",
    borderColor: "border-purple-500",
    features: [
      "Interactive Property tour videos with AI-guided narration",
      "Custom scripts highlight key property features",
      "Explore properties similar to browsing social media content",
      "Engaging virtual experience for buyers",
      "Ideal for showcasing large or unique properties",
    ],
    tag: { label: "Video Tour", bgColor: "bg-purple-600" },
  },
  {
    title: "Rent Featured Billboard",
    borderColor: "border-amber-500",
    features: [
      "A fixed slot on the Rent Locality Page for maximum visibility",
      "Displays upto 5 Rent properties per slot within a locality",
      "Sellers can directly choose which properties to feature",
      "Manage and update featured properties easily through the dashboard",
    ],
    tag: { label: "Rent Promo", bgColor: "bg-amber-600" },
  },
  {
    title: "DigiLite",
    borderColor: "border-indigo-500",
    features: [
      "Content product that captures and displays a 360 Degree panorama of the property",
      "Platform integration with ad products driving user engagement",
      "Easy distribution and can be accessed anywhere and anytime",
    ],
    tag: { label: "360° View", bgColor: "bg-indigo-700" },
  },


];

// Data for developer feature cards (from the image)
const developerPackages = [
  // {
  //   title: "Housing Shorts",
  //   borderColor: "border-purple-500",
  //   features: [
  //     "Interactive Property tour videos with AI-guided narration",
  //     "Custom scripts highlight key property features",
  //     "Explore properties similar to browsing social media content",
  //     "Engaging virtual experience for buyers",
  //     "Ideal for showcasing large or unique properties",
  //   ],
  //   tag: { label: "Video Tour", bgColor: "bg-purple-600" },
  // },
  // {
  //   title: "Rent Featured Billboard",
  //   borderColor: "border-amber-500",
  //   features: [
  //     "A fixed slot on the Rent Locality Page for maximum visibility",
  //     "Displays upto 5 Rent properties per slot within a locality",
  //     "Sellers can directly choose which properties to feature",
  //     "Manage and update featured properties easily through the dashboard",
  //   ],
  //   tag: { label: "Rent Promo", bgColor: "bg-amber-600" },
  // },
  // {
  //   title: "DigiLite",
  //   borderColor: "border-indigo-500",
  //   features: [
  //     "Content product that captures and displays a 360 Degree panorama of the property",
  //     "Platform integration with ad products driving user engagement",
  //     "Easy distribution and can be accessed anywhere and anytime",
  //   ],
  //   tag: { label: "360° View", bgColor: "bg-indigo-700" },
  // },
];


// Main Component
export default function BrokerPage() {
  const [activeTab, setActiveTab] = useState("broker");

  // Helper component to render a package card (used for both broker and developer)
  const PackageCard = ({ pkg }) => (
    <div
      className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${pkg.borderColor} flex flex-col justify-between`}
    >
      <div>
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-lg font-semibold">{pkg.title}</div>
          <span
            className={`text-xs text-white px-2 py-1 rounded ${pkg.tag.bgColor}`}
          >
            {pkg.tag.label}
          </span>
        </div>

        {/* Features Heading */}
        <div className="text-base font-semibold text-indigo-700 mb-3">
          Features
        </div>

        {/* Features List */}
        <div className="text-gray-700 space-y-2 text-sm">
          {pkg.features.map((feature, i) => (
            <p key={i}>• {feature}</p>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <ActionButtons />
    </div>
  );

  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      {/* ===== Hero Section ===== */}
      <section
        className="relative h-[80vh] md:h-[90vh] lg:h-[100vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1900&q=100')",
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/0"></div>

        {/* Centered text */}
        <div className="relative z-10 text-center px-4 md:px-8 max-w-3xl">
          <h5 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-xl mb-4">
            List your Brokerage for Maximum Visibility
          </h5>
          <p className="text-base md:text-lg lg:text-xl text-gray-200 drop-shadow-md">
            Explore our broker-focused ad products for best engagement
          </p>
        </div>
      </section>

      {/* ===== Tabs Section ===== */}
      <div className="flex justify-start max-w-6xl mx-auto px-6 md:px-12 mt-8">
        <div className="flex space-x-8 text-lg font-semibold text-gray-700">
          <button
            onClick={() => setActiveTab("broker")}
            className={`pb-2 transition duration-200 ${
              activeTab === "broker"
                ? "text-gray-900 border-b-2 border-indigo-600"
                : "hover:text-gray-800"
            }`}
          >
            Broker
          </button>
          <button
            onClick={() => setActiveTab("developer")}
            className={`pb-2 transition duration-200 ${
              activeTab === "developer"
                ? "text-gray-900 border-b-2 border-indigo-600"
                : "hover:text-gray-800"
            }`}
          >
            Developer
          </button>
        </div>
      </div>
      <div className="border-b border-gray-200 max-w-6xl mx-auto px-6 md:px-12 mb-10"></div>

      {/* ===== Broker Features Section ===== */}
      {activeTab === "broker" && (
        <section className="px-6 md:px-12 py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
              Broker Packages & Features
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {brokerPackages.map((pkg, index) => (
                <PackageCard key={index} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Developer Features Section (New Content) ===== */}
      {activeTab === "developer" && (
        <section className="px-6 md:px-12 py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
              Developer Packages & Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {developerPackages.map((pkg, index) => (
                // Use lg:grid-cols-3 instead of lg:grid-cols-4 
                // to better space the 3 developer packages from the image
                <div key={index} className="lg:col-span-1 sm:col-span-1"> 
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}