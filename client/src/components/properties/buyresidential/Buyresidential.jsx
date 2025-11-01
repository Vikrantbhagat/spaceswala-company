import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { propertiesData } from "./PropertiesData";
import { Check, MapPin, ArrowLeft } from "lucide-react";

const BuyResidential = () => {
  const navigate = useNavigate();
  const cities = Object.keys(propertiesData);
  const [selectedCity, setSelectedCity] = useState("Noida");

  const properties = propertiesData[selectedCity] || [];

  return (
    <div className="min-h-screen bg-[#ecf0f5] text-black font-sans pt-16">
      {/* Header */}
      <header className="flex flex-col items-center justify-center py-10 border-b border-gray-700 relative">
        <h1 className="text-3xl md:text-4xl font-semibold text-center">
          Buy{" "}
          <span className="text-blue-400">Spaceswala Properties</span> In{" "}
          <span className="text-blue-400">{selectedCity}</span>
        </h1>
        <div className="mt-4 w-4/5 border-t border-gray-600"></div>

        {/* 🔙 Back to Services Button */}
        <button
          onClick={() => navigate("/services")}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2 bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-all duration-300 shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </button>
      </header>

      {/* City Buttons */}
      <section className="flex flex-wrap justify-center gap-3 py-8 px-4">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => setSelectedCity(city)}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
              city === selectedCity
                ? "bg-blue-500 text-white shadow-lg scale-105"
                : "bg-gray-100 text-gray-900 hover:bg-blue-400 hover:text-white hover:scale-105"
            }`}
          >
            {city}
          </button>
        ))}
      </section>

      {/* Property List */}
      <section className="max-w-6xl mx-auto px-6 pb-20 space-y-8">
        {properties.map((property) => (
          <div
            key={property.id}
            className="flex flex-col md:flex-row border border-blue-500 bg-[#263547] rounded-lg overflow-hidden shadow-lg hover:shadow-blue-400/40 transition-all duration-300"
          >
            {/* Image Section */}
            <div className="relative md:w-1/2">
              <img
                src={property.image}
                alt={property.name}
                className="w-full h-[320px] md:h-[400px] object-cover object-center hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-blue-400 text-gray-900 text-xs font-semibold px-3 py-1 rounded-sm shadow">
                {property.status}
              </span>
            </div>

            {/* Content Section */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-blue-400">
                  {property.name}
                </h2>
                <p className="flex items-center text-gray-300 mt-1">
                  <MapPin size={16} className="text-blue-400 mr-2" />
                  {property.location}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-4 text-sm bg-[#33445a] p-4 rounded-md">
                  <div>
                    <p className="text-gray-400">Type:</p>
                    <p className="font-semibold text-white">{property.type}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Starting Price:</p>
                    <p className="font-semibold text-blue-400">
                      {property.price}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  {property.details.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check size={14} className="text-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="mt-6 bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold py-2 rounded-md shadow-md hover:opacity-90 transition-all">
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default BuyResidential;
