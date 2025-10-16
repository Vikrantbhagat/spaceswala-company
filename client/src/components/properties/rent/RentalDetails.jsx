// src/components/properties/rent/RentalDetails.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Bed,
  Bath,
  Ruler,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ArrowLeft,
  Star,
  Heart,
  Share2,
  Eye,
  Dumbbell,
  Car,
  Wifi,
  Dog,
  Coffee,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import rentalsData from "./RentalData";

const RentalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const rental = rentalsData.find((item) => item.id.toString() === id);

  if (!rental) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3">Property Not Found</h2>
          <button
            onClick={() => navigate("/rent")}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const rentalAmenities = [
    { name: "Air Conditioning", icon: "❄️", available: true },
    { name: "Fitness Center", icon: Dumbbell, available: true },
    { name: "Parking", icon: Car, available: true },
    { name: "Pet Friendly", icon: Dog, available: true },
    { name: "High-Speed WiFi", icon: Wifi, available: true },
    { name: "Coffee Bar", icon: Coffee, available: false },
    { name: "24/7 Security", icon: Shield, available: true },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <p className="text-gray-700">{rental.description}</p>
          </div>
        );
      case "amenities":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rentalAmenities.map((amenity, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                  amenity.available
                    ? "border-green-200 bg-green-50 hover:border-green-300 hover:bg-green-100"
                    : "border-gray-200 bg-gray-50 opacity-60"
                }`}
              >
                {typeof amenity.icon === "string" ? (
                  <span className="text-2xl">{amenity.icon}</span>
                ) : (
                  <amenity.icon className="w-6 h-6 text-gray-600" />
                )}
                <span
                  className={`font-medium flex-1 ${
                    amenity.available ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {amenity.name}
                </span>
                {!amenity.available && (
                  <span className="text-xs font-semibold text-red-500 px-2 py-1 bg-red-100 rounded-full">
                    Coming Soon
                  </span>
                )}
              </div>
            ))}
          </div>
        );
      case "location":
        return (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-6 h-6 text-red-500" />
              <span className="text-gray-700 font-medium">{rental.location}</span>
            </div>
            <p className="text-gray-600">
              Located in a convenient area with nearby amenities and transport options.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-red-500"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <h1 className="font-bold text-lg text-gray-900">Rental Details</h1>
        <div />
      </nav>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Image Gallery */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src={rental.images[selectedImage]}
            alt={rental.title}
            className="w-full h-96 object-cover rounded-xl transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute bottom-4 left-4 flex gap-2 overflow-x-auto">
            {rental.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-12 border-2 rounded-lg overflow-hidden transition-all ${
                  selectedImage === index
                    ? "border-red-500 ring-2 ring-red-300"
                    : "border-gray-200"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Rental Header */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col lg:flex-row justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">{rental.title}</h2>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin className="w-5 h-5 text-red-500" />
              <span>{rental.location}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {rental.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right lg:text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {rental.price}/month
            </div>
            <div className="text-sm text-green-600 font-semibold">Available Now</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow mb-8">
          <nav className="flex space-x-8 px-8">
            {[
              { id: "overview", label: "Overview", icon: MapPin },
              { id: "amenities", label: "Amenities", icon: Dumbbell },
              { id: "location", label: "Location", icon: MapPin },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 font-semibold border-b-2 transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "border-red-500 text-red-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow"
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default RentalDetails;
