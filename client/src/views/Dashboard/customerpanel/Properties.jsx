import React, { useState, useEffect } from "react";
import {
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Calendar,
  Key,
  Trash2,
  Edit2,
  Eye,
  Zap,
  Tag,
} from "lucide-react";

// --- Mock Data (Using Real Images) ---
const mockProperties = [
  {
    id: 1,
    title: "Luxury Sky Villa",
    location: "Mumbai, Maharashtra",
    price: "₹ 5.5 Cr",
    type: "Apartment",
    status: "Owned",
    date: "2020-03-15",
    currentValue: "₹ 6.2 Cr",
    yoyGain: "+12.7%",
    rentalIncome: "₹ 1.8 Lac/Mo",
    image:
      "https://i.pinimg.com/1200x/95/6a/7c/956a7ce082690edcc3190f0f048ed078.jpg", 
  },
  {
    id: 2,
    title: "Modern Row House",
    location: "Bangalore, Karnataka",
    price: "₹ 2.1 Cr",
    type: "Row House",
    status: "Viewing Scheduled",
    date: "2023-11-20",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    image:
      "https://i.pinimg.com/474x/49/92/43/499243c94ce0910404c37653dc5bf900.jpg", 
  },
  {
    id: 3,
    title: "Premium Residential Plot",
    location: "Gurgaon, Haryana",
    price: "₹ 85 Lac",
    type: "Plot",
    status: "Saved",
    date: "2024-01-05",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    image:
      "https://i.pinimg.com/1200x/de/a9/80/dea980956c39dce81de1e008fccf9f8b.jpg", 
  },
];

// --- Detail Item Component ---
const DetailItem = ({ icon: Icon, label, value, colorClass = "text-gray-700" }) => (
  <div className="flex flex-col p-3 bg-white/80 backdrop-blur-md rounded-xl border border-gray-100 shadow-sm transition duration-300 hover:shadow-lg">
    <div className="flex items-center mb-1">
      <Icon size={18} className={`mr-2 ${colorClass}`} />
      <p className="text-xs uppercase text-gray-500 font-semibold tracking-wider">{label}</p>
    </div>
    <p className={`text-xl font-extrabold ${colorClass}`}>{value}</p>
  </div>
);

// --- Property Card Component ---
const PropertyDetailCard = ({ property }) => {
  const isOwned = property.status === "Owned";

  const getStatusClasses = (status) => {
    switch (status) {
      case "Owned":
        return "bg-teal-500 text-white border-teal-600";
      case "Viewing Scheduled":
        return "bg-amber-500 text-white border-amber-600";
      case "Saved":
        return "bg-indigo-500 text-white border-indigo-600";
      default:
        return "bg-gray-400 text-white border-gray-500";
    }
  };

  const ButtonStyles =
    "flex-1 flex items-center justify-center px-4 py-3 font-bold rounded-xl transition-all duration-300 shadow-lg transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden";

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
      <div className="flex flex-col lg:flex-row">
        {/* Image Section */}
        <div className="w-full lg:w-2/5 h-80 lg:h-auto overflow-hidden relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full  object-cover transition-transform duration-700 hover:scale-110"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/800x600/3182CE/ffffff?text=${encodeURIComponent(
                property.type
              )}+Placeholder`;
            }}
          />
          {/* Status Badge */}
          <span
            className={`absolute top-5 left-5 px-4 py-1.5 text-sm font-bold rounded-full shadow-md ${getStatusClasses(
              property.status
            )}`}
          >
            {property.status}
          </span>
          {/* Price Tag */}
          <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-extrabold text-2xl rounded-tr-xl shadow-lg">
            {property.price}
          </div>
        </div>

        {/* Details & Actions */}
        <div className="w-full lg:w-3/5 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">
              {property.title}
            </h3>
            <p className="text-md text-gray-500 flex items-center mb-6 font-medium">
              <MapPin size={20} className="mr-2 text-blue-600" /> {property.location}
              <span className="ml-4 px-3 py-0.5 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full flex items-center">
                <Tag size={12} className="mr-1" />
                {property.type}
              </span>
            </p>

            {/* Owned Properties */}
            {isOwned && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 mb-6 border-y border-gray-100">
                <DetailItem icon={DollarSign} label="Current Value" value={property.currentValue} colorClass="text-blue-700" />
                <DetailItem icon={TrendingUp} label="YOY Gain" value={property.yoyGain} colorClass="text-teal-600" />
                <DetailItem icon={Calendar} label="Acquired On" value={property.date} colorClass="text-gray-600" />
                <DetailItem icon={DollarSign} label="Rental Income" value={property.rentalIncome} colorClass="text-purple-600" />
              </div>
            )}

            {/* Non-Owned Properties */}
            {!isOwned && (
              <div
                className="p-4 rounded-xl mb-6 shadow-inner"
                style={{
                  backgroundColor:
                    property.status === "Viewing Scheduled" ? "#fffbe6" : "#f0f3ff",
                }}
              >
                <p
                  className="text-sm font-semibold flex items-center"
                  style={{
                    color: property.status === "Viewing Scheduled" ? "#92400e" : "#3730a3",
                  }}
                >
                  {property.status === "Viewing Scheduled" ? (
                    <Calendar size={18} className="mr-2" />
                  ) : (
                    <Zap size={18} className="mr-2" />
                  )}
                  {property.status === "Viewing Scheduled"
                    ? "Viewing Confirmed"
                    : "Priority Listing"}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{
                    color: property.status === "Viewing Scheduled" ? "#b45309" : "#4f46e5",
                  }}
                >
                  {property.status === "Viewing Scheduled"
                    ? `Your appointment is scheduled for: ${property.date}.`
                    : "This property matches your criteria. Ready to arrange a viewing?"}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <button
              className={`${ButtonStyles} bg-gradient-to-r from-blue-600 to-indigo-600 text-white`}
            >
              <Eye size={18} className="mr-2" /> Full Property Report
            </button>

            {isOwned ? (
              <>
                <button className={`${ButtonStyles} bg-white text-purple-700 border border-purple-300 hover:bg-purple-50`}>
                  <Key size={18} className="mr-2" /> Manage Lease
                </button>
                <button className={`${ButtonStyles} bg-white text-red-600 border border-red-300 hover:bg-red-50`}>
                  <DollarSign size={18} className="mr-2" /> List for Sale
                </button>
              </>
            ) : (
              <>
                <button className={`${ButtonStyles} bg-white text-teal-600 border border-teal-300 hover:bg-teal-50`}>
                  <Edit2 size={18} className="mr-2" /> Schedule Call
                </button>
                <button className={`${ButtonStyles} bg-white text-gray-500 border border-gray-300 hover:bg-red-50 hover:text-red-500`}>
                  <Trash2 size={18} className="mr-2" /> Remove
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Properties Component ---
export default function Properties() {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative p-4 md:p-12 min-h-screen w-full font-sans bg-gradient-to-br from-gray-50 via-white to-gray-100">
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#cbd5e1_1px,transparent_0)] bg-[length:24px_24px] opacity-20 pointer-events-none"></div>

      {/* Header */}
      <header
        className={`relative mb-12 transition-all duration-700 ease-out p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100 ${hasAnimated ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 flex items-center">
          <Home size={32} className="mr-3 text-blue-600" /> Property Portfolio Hub
        </h1>
        <p className="text-gray-600 mt-3 text-lg border-t pt-3 animate-pulse">
          A centralized, real-time view of your <b>owned assets</b> and actively <b>tracked listings</b>.
        </p>
      </header>

      {/* Property List */}
      <div className="space-y-10">
        {mockProperties.map((p, index) => (
          <div
            key={p.id}
            className={`transition-all duration-700 ease-out ${hasAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: `${index * 150 + 200}ms` }}
          >
            <PropertyDetailCard property={p} />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 relative p-10 bg-gradient-to-r from-indigo-700 via-blue-700 to-indigo-800 rounded-3xl shadow-2xl text-center transition-all duration-500 hover:scale-[1.01] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_70%)]"></div>
        <h3 className="text-3xl font-extrabold text-white mb-2">Ready to Expand Your Portfolio?</h3>
        <p className="text-indigo-200 mb-6 text-md">
          Find the next lucrative investment opportunity or add an external property to track its performance.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-8 py-3 bg-yellow-400 text-indigo-900 font-extrabold rounded-full shadow-xl hover:bg-yellow-300 transform hover:-translate-y-1 active:scale-95 transition-all">
            Browse 1,245 New Listings
          </button>
          <button className="px-8 py-3 bg-white/10 text-white font-semibold rounded-full shadow-lg border border-white/30 hover:bg-white/20 transform hover:-translate-y-1 active:scale-95 transition-all">
            Add External Property
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm py-10 mt-20 border-t border-gray-200">
        © {new Date().getFullYear()} <span className="hover:underline cursor-pointer">Spaceswala Property Management</span>. All rights reserved.
      </footer>
    </div>
  );
}
