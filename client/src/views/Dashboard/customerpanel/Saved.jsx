import React from "react";
import {
  MapPin,
  DollarSign,
  Heart,
  Eye,
  MessageSquare,
  Trash2,
} from "lucide-react";

// --- Mock Data: Saved Properties (Updated with Pinterest HD Images) ---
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
      "https://i.pinimg.com/736x/35/0a/fd/350afda11eb15928f37f58d8ca0f3d7b.jpg",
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
      "https://i.pinimg.com/736x/b6/55/53/b65553a10a792cb0765306e5c1c40932.jpg",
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
      "https://i.pinimg.com/1200x/4e/31/85/4e3185f3b661046ba8d7e0e1953be998.jpg",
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
      "https://i.pinimg.com/1200x/e1/78/2e/e1782e7d0755d76b965bc78d96a295af.jpg",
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
      "https://i.pinimg.com/736x/dc/9b/c7/dc9bc73161acc9eefb174a026af7849b.jpg",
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
      "https://i.pinimg.com/736x/86/6d/6e/866d6e391365b370905391cead925d3a.jpg",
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
      "https://i.pinimg.com/736x/f3/69/93/f36993e1121e7579484ceff27543e0af.jpg",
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
      "https://i.pinimg.com/736x/c2/2f/69/c22f6944c6ed8471e7238526edc11290.jpg",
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
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/400x300/E5E7EB/4B5563?text=Saved+Listing";
          }}
        />
        {/* Heart Icon */}
        <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md text-red-500">
          <Heart size={20} fill="currentColor" />
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-1 leading-tight">
          {property.title}
        </h3>
        <p className="text-sm text-gray-500 flex items-center mb-4">
          <MapPin size={16} className="mr-2 text-blue-500" /> {property.location}
        </p>

        {/* Price + Features */}
        <div className="flex items-center justify-between border-t border-b py-3 mb-4">
          <div className="flex flex-col items-start">
            <p className="text-xs uppercase text-gray-500">Price</p>
            <p className="text-lg font-extrabold text-teal-600 flex items-center">
              <DollarSign size={18} className="mr-1" />
              {property.price}
            </p>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-gray-700">
              {property.beds > 0 ? `${property.beds} Bed, ` : ""}
              {property.baths > 0 ? `${property.baths} Bath` : "N/A"}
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
        <p className="text-gray-500 mt-1">
          Properties you have bookmarked. Review and take action on your
          favorites.
        </p>
      </header>

      {/* Saved Properties Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {mockSavedProperties.map((p) => (
          <SavedPropertyCard key={p.id} property={p} />
        ))}
      </div>

      {mockSavedProperties.length === 0 && (
        <div className="p-12 text-center bg-white rounded-xl shadow-lg border border-dashed border-gray-300">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800">
            Your Saved List is Empty
          </h3>
          <p className="text-gray-500 mt-2">
            Start exploring our listings and hit the save button to track
            properties you love!
          </p>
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
