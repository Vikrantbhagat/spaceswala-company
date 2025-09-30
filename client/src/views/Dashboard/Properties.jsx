import React from "react";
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
} from "lucide-react";

// --- Mock Data ---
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
      "https://images.unsplash.com/photo-1583608240008-251f0340578e?auto=compress&cs=tinysrgb&w=800",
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
      "https://images.unsplash.com/photo-1518780780287-f8cc0af4a0f4?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    title: "Residential Plot",
    location: "Gurgaon, Haryana",
    price: "₹ 85 Lac",
    type: "Plot",
    status: "Saved",
    date: "2024-01-05",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    image:
      "https://images.unsplash.com/photo-1549419163-bb406180a672?auto=compress&cs=tinysrgb&w=800",
  },
];

// --- Property Card Component ---
const PropertyDetailCard = ({ property }) => {
  const isOwned = property.status === "Owned";

  const getStatusClasses = (status) => {
    switch (status) {
      case "Owned":
        return "bg-green-100 text-green-700 border-green-300";
      case "Viewing Scheduled":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Saved":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-2xl">
      <div className="flex flex-col lg:flex-row">
        {/* Image Section */}
        <div className="w-full lg:w-1/3 h-64 lg:h-auto overflow-hidden relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/E5E7EB/4B5563?text=Property+Image"; }}
          />
          <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full border ${getStatusClasses(property.status)}`}>
            {property.status}
          </span>
        </div>

        {/* Details & Actions Section */}
        <div className="w-full lg:w-2/3 p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-bold text-gray-900 leading-tight pr-4">{property.title}</h3>
              <span className="text-sm font-medium text-gray-600 px-3 py-1 bg-gray-100 rounded-full">{property.type}</span>
            </div>
            <p className="text-md text-gray-500 flex items-center mb-4">
              <MapPin size={18} className="mr-2 text-blue-500" /> {property.location}
            </p>

            {/* Financial Summary (Only for Owned Properties) */}
            {isOwned && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-b py-4 mb-4 bg-gray-50 rounded-lg p-3">
                <div className="flex flex-col">
                  <p className="text-xs uppercase text-gray-500">Acquisition Price</p>
                  <p className="text-lg font-bold text-gray-800">{property.price}</p>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs uppercase text-gray-500">Current Valuation</p>
                  <p className="text-lg font-bold text-blue-600">{property.currentValue}</p>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs uppercase text-gray-500">Annual Gain</p>
                  <p className={`text-lg font-bold ${property.yoyGain.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {property.yoyGain}
                  </p>
                </div>
                <div className="flex flex-col col-span-2 md:col-span-1">
                  <p className="text-xs uppercase text-gray-500">Rental Income</p>
                  <p className="text-lg font-bold text-purple-600 flex items-center">
                     <DollarSign size={16} className="mr-1"/> {property.rentalIncome}
                  </p>
                </div>
              </div>
            )}

            {/* Non-Owned Status Details */}
            {!isOwned && property.status === "Viewing Scheduled" && (
                <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg mb-4">
                    <p className="text-sm font-semibold text-yellow-800 flex items-center">
                        <Calendar size={18} className="mr-2"/> Viewing on: <span className="ml-1 font-bold">{property.date}</span>
                    </p>
                    <p className="text-xs text-yellow-700 mt-1">Please ensure confirmation from your agent 24 hours prior.</p>
                </div>
            )}
            {!isOwned && property.status === "Saved" && (
                <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded-lg mb-4">
                    <p className="text-sm font-semibold text-blue-800 flex items-center">
                        <Zap size={18} className="mr-2"/> Interested in this property?
                    </p>
                    <p className="text-xs text-blue-700 mt-1">Contact your agent to schedule a viewing or request a valuation report.</p>
                </div>
            )}
          </div>
          
          {/* Action Buttons */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <button className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md">
              <Eye size={18} className="mr-2" /> View Details
            </button>
            
            {isOwned && (
              <>
                <button className="flex-1 flex items-center justify-center px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-md">
                  <Key size={18} className="mr-2" /> Manage Rental
                </button>
                <button className="flex-1 flex items-center justify-center px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors shadow-md">
                  <DollarSign size={18} className="mr-2" /> List for Sale
                </button>
              </>
            )}
            {!isOwned && (
              <>
                 <button className="flex-1 flex items-center justify-center px-4 py-2 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors shadow-md">
                  <Edit2 size={18} className="mr-2" /> Schedule Viewing
                </button>
                 <button className="flex-1 flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition-colors border border-red-300">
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
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen w-full">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Property Center</h1>
        <p className="text-gray-500 mt-1">Manage all your owned assets and tracked listings in one place.</p>
      </header>

      {/* --- Property List --- */}
      <div className="space-y-8">
        {mockProperties.map((p) => (
          <PropertyDetailCard key={p.id} property={p} />
        ))}
      </div>

      {/* Action Prompt */}
      <div className="mt-12 p-8 bg-indigo-50 border-t-4 border-indigo-500 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-bold text-indigo-800 mb-2">Ready for your next investment?</h3>
          <p className="text-indigo-600 mb-6">Explore new listings or upload details for a property you already own.</p>
          <div className="flex justify-center gap-4 flex-wrap">
              <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-colors">
                  Browse New Listings
              </button>
              <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-md border border-indigo-300 hover:bg-indigo-50 transition-colors">
                  Add External Property
              </button>
          </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-xs py-4 mt-12 border-t border-gray-200">
          © {new Date().getFullYear()} Spaceswala Property Management.
      </footer>
    </div>
  );
}
