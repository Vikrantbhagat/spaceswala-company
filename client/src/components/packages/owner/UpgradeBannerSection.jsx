import React from "react";
import { Zap } from "lucide-react"; // Make sure you have lucide-react installed

const UpgradeBannerSection = ({ propertyType, setPropertyType }) => {
  const propertyTypes = ["For Rent", "For Sell", "For Buy"];

  // Determine messaging based on selected property type
  const messages = {
    "For Rent": {
      title: "Maximize Your Rental Income",
      subtitle: "Boost your visibility to 5X and find the perfect tenant faster.",
    },
    "For Sell": {
      title: "Achieve the Best Sale Price",
      subtitle: "Get professional photos and dedicated relationship management for a quick sale.",
    },
    "For Buy": {
      title: "Find the Best Paying Roommates",
      subtitle: "Connect with verified tenants and manage your entire PG/Hostel community.",
    },
  };

  const currentMessage = messages[propertyType] || messages["For Rent"];

  return (
    <section className="bg-white pt-10 pb-14 px-6 shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* === Top Banner Text === */}
        <div className="flex flex-col items-center text-center mb-8 space-y-4 md:space-y-0 md:flex-row md:justify-center md:gap-6">
          <p className="text-xl font-medium text-gray-800">
            Get <strong className="text-purple-600">10x leads</strong> by upgrading to an owner plan
          </p>
          <a
            href="#"
            className="text-purple-600 hover:text-purple-800 font-semibold flex items-center transition duration-150"
          >
            Explore Commercial Packages
          </a>
        </div>

        {/* === Main Upgrade Box === */}
        <div className="bg-white p-8 rounded-2xl shadow-2xl border border-indigo-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentMessage.title}</h2>
            <p className="text-lg text-gray-600">{currentMessage.subtitle}</p>
          </div>

          {/* === Property Type Toggle === */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex rounded-full bg-gray-100 p-1 shadow-inner">
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setPropertyType(type)}
                  className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${
                    propertyType === type
                      ? "bg-indigo-600 text-white shadow-md transform scale-105"
                      : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* === Visibility and Upgrade CTA === */}
          <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200 flex flex-col md:flex-row items-center justify-between shadow-inner">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <Zap className="w-8 h-8 text-indigo-600 flex-shrink-0" />
              <p className="text-gray-700 font-medium">
                Your current plan visibility:{" "}
                <span className="text-indigo-700 font-bold">45%</span>
              </p>
            </div>
            <a
              href="#pricing-compare"
              className="bg-indigo-600 text-white px-6 py-3 font-bold rounded-full shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02]"
            >
              Upgrade Now to Increase Visibility
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpgradeBannerSection;
