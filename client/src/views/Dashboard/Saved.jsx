import React from "react";
import {
  MapPin,
  DollarSign,
  Heart,
  Eye,
  MessageSquare,
  Trash2,
} from "lucide-react";

// --- Mock Data: Saved Properties (can be reused from other components) ---
const mockSavedProperties = [
  {
    id: 101,
    title: "Eco-Friendly Duplex",
    location: "Pune, Maharashtra",
    price: "₹ 1.7 Cr",
    beds: 3,
    baths: 3,
    area: "1850 sqft",
    listedDate: "2 days ago",
    image:
      "https://images.unsplash.com/photo-1574362145781-a6b412401f7c?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 102,
    title: "Seaview Penthouse",
    location: "Goa, North Goa",
    price: "₹ 4.2 Cr",
    beds: 4,
    baths: 4,
    area: "3200 sqft",
    listedDate: "1 week ago",
    image:
      "https://images.unsplash.com/photo-1560448204-62772590214a?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 103,
    title: "Charming Hillside Cottage",
    location: "Manali, Himachal Pradesh",
    price: "₹ 95 Lac",
    beds: 2,
    baths: 2,
    area: "1200 sqft",
    listedDate: "3 weeks ago",
    image:
      "https://images.unsplash.com/photo-1587840172605-e36618a56248?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 104,
    title: "Metropolitan Apartment",
    location: "Mumbai, Maharashtra",
    price: "₹ 3.5 Cr",
    beds: 3,
    baths: 2,
    area: "1600 sqft",
    listedDate: "1 day ago",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 105,
    title: "Spacious Farmhouse Plot",
    location: "Hyderabad, Telangana",
    price: "₹ 1.1 Cr",
    beds: 0,
    baths: 0,
    area: "5000 sqft",
    listedDate: "4 days ago",
    image:
      "https://images.unsplash.com/photo-1447081702581-645091a100dc?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 106,
    title: "Luxury Commercial Space",
    location: "New Delhi, NCR",
    price: "₹ 8.8 Cr",
    beds: 0,
    baths: 1,
    area: "2500 sqft",
    listedDate: "1 week ago",
    image:
      "https://images.unsplash.com/photo-1488556426743-39130765955b?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 107,
    title: "Budget 2BHK Flat",
    location: "Chennai, Tamil Nadu",
    price: "₹ 55 Lac",
    beds: 2,
    baths: 2,
    area: "900 sqft",
    listedDate: "1 month ago",
    image:
      "https://images.unsplash.com/photo-1628172836214-386f687441dc?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 108,
    title: "Riverside Studio",
    location: "Kochi, Kerala",
    price: "₹ 80 Lac",
    beds: 1,
    baths: 1,
    area: "650 sqft",
    listedDate: "5 days ago",
    image:
      "https://images.unsplash.com/photo-1590483427909-009762692095?auto=compress&cs=tinysrgb&w=800",
  },
];

// --- Property Card Component ---
const SavedPropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="h-48 overflow-hidden relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/E5E7EB/4B5563?text=Saved+Listing"; }}
        />
        {/* Heart Icon to indicate Saved Status */}
        <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md text-red-500">
          <Heart size={20} fill="currentColor" />
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-1 leading-tight">{property.title}</h3>
        <p className="text-sm text-gray-500 flex items-center mb-4">
          <MapPin size={16} className="mr-2 text-blue-500" /> {property.location}
        </p>

        {/* Financial and Feature Summary */}
        <div className="flex items-center justify-between border-t border-b py-3 mb-4">
          <div className="flex flex-col items-start">
            <p className="text-xs uppercase text-gray-500">Price</p>
            <p className="text-lg font-extrabold text-teal-600 flex items-center">
              <DollarSign size={18} className="mr-1"/>{property.price}
            </p>
          </div>
          <div className="text-right">
             <span className="text-sm font-medium text-gray-700">
                {property.beds > 0 ? `${property.beds} Bed, ` : ''} 
                {property.baths > 0 ? `${property.baths} Bath` : 'N/A'}
             </span>
             <p className="text-xs text-gray-500">{property.area}</p>
          </div>
        </div>
        
        <p className="text-xs text-gray-400 mb-4">Saved {property.listedDate}</p>

        {/* Actions */}
        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white font-semibold rounded-lg text-sm hover:bg-blue-700 transition-colors shadow-md">
            <Eye size={18} className="mr-1" /> View
          </button>
          <button className="flex-1 flex items-center justify-center px-3 py-2 bg-teal-500 text-white font-semibold rounded-lg text-sm hover:bg-teal-600 transition-colors shadow-md">
            <MessageSquare size={18} className="mr-1" /> Agent
          </button>
          <button className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};


// --- Main Saved Component ---
export default function Saved() {
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen w-full">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Saved Listings</h1>
        <p className="text-gray-500 mt-1">Properties you have bookmarked. Review and take action on your favorites.</p>
      </header>

      {/* --- Saved Properties Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {mockSavedProperties.map((p) => (
          <SavedPropertyCard key={p.id} property={p} />
        ))}
      </div>

      {mockSavedProperties.length === 0 && (
          <div className="p-12 text-center bg-white rounded-xl shadow-lg border border-dashed border-gray-300">
              <Heart size={48} className="mx-auto text-gray-400 mb-4"/>
              <h3 className="text-xl font-semibold text-gray-800">Your Saved List is Empty</h3>
              <p className="text-gray-500 mt-2">Start exploring our listings and hit the save button to track properties you love!</p>
              <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors">
                  Start Browsing
              </button>
          </div>
      )}

      {/* Footer */}
      <footer className="text-center text-gray-400 text-xs py-4 mt-12 border-t border-gray-200">
          © {new Date().getFullYear()} Spaceswala. Your favorites, always tracked.
      </footer>
    </div>
  );
}
