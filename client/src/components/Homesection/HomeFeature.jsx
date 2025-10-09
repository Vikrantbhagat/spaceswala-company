import React, { useState, useMemo } from "react";
import { MapPin, Bed, Bath, Square, ArrowRight, Search, Landmark } from "lucide-react";

const allProperties = [
  { image: "https://i.pinimg.com/1200x/36/a4/74/36a4743b0404a2bae459a021e2da4d78.jpg", title: "Luxury Sea-View Penthouse", location: "Mumbai, Bandra", price: "₹8.5 Cr", beds: 4, baths: 4, area: "3,200", type: "Apartment", famous: false, city: "Mumbai" },
  { image: "https://i.pinimg.com/1200x/d8/18/b7/d818b7a63a20db75a7aa6a6b595b09dc.jpg", title: "Gateway Residence (Colaba)", location: "Mumbai, Colaba", price: "₹25 Cr", beds: 6, baths: 6, area: "6,000", type: "Villa", famous: true, city: "Mumbai" },
  { image: "https://i.pinimg.com/736x/60/2c/3c/602c3c87ef62b58f861619f59ca1770c.jpg", title: "BKC Commercial Tower Floor", location: "Mumbai, BKC", price: "₹40 Cr", beds: null, baths: null, area: "10,000", type: "Commercial", famous: false, city: "Mumbai" },
  { image: "https://i.pinimg.com/736x/23/b4/46/23b44638f6ed5a5a42794850b83deedf.jpg", title: "Smart Villa with Home Automation", location: "Bangalore, Whitefield", price: "₹5.2 Cr", beds: 5, baths: 5, area: "4,500", type: "Villa", famous: false, city: "Bangalore" },
  { image: "https://i.pinimg.com/1200x/cc/cf/74/cccf74efb13cff0251b8b54569961fe2.jpg", title: "Prestige Commercial Hub (MG Road)", location: "Bangalore, MG Road", price: "₹18 Cr", beds: null, baths: null, area: "8,500", type: "Commercial", famous: true, city: "Bangalore" },
  { image: "https://i.pinimg.com/736x/d5/26/b0/d526b09b72d750051b32a74675b2358c.jpg", title: "Premium Retail Space", location: "Delhi, Noida", price: "₹12 Cr", beds: null, baths: null, area: "6,000", type: "Commercial", famous: false, city: "Delhi" },
  { image: "https://i.pinimg.com/736x/42/5f/79/425f792c46c31f24fa2eb9ed4d193daa.jpg", title: "Lutyens' Signature Bungalow", location: "Delhi, Lutyens Zone", price: "₹45 Cr", beds: 7, baths: 8, area: "10,000", type: "Bungalow", famous: true, city: "Delhi" },
  { image: "https://i.pinimg.com/736x/dc/7c/36/dc7c36d185be6c5fe5f4e20709804eaa.jpg", title: "Hi-Tech City Apartment", location: "Hyderabad, Gachibowli", price: "₹2.8 Cr", beds: 3, baths: 3, area: "1,800", type: "Apartment", famous: false, city: "Hyderabad" },
  { image: "https://i.pinimg.com/1200x/8c/b6/93/8cb693616e4d9ad08b8aa71364190474.jpg", title: "Old City Heritage View Plot", location: "Hyderabad, Charminar", price: "₹9 Cr", beds: null, baths: null, area: "7,500", type: "Land", famous: true, city: "Hyderabad" },
];

export default function FeaturedProperties() {
  const [searchTitle, setSearchTitle] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [filtered, setFiltered] = useState(allProperties);

  const handleSearch = () => {
    const titleTerm = searchTitle.trim().toLowerCase();
    const locationTerm = searchLocation.trim().toLowerCase();

    const results = allProperties.filter(
      (p) =>
        (p.title.toLowerCase().includes(titleTerm) ||
          p.type.toLowerCase().includes(titleTerm)) &&
        (p.location.toLowerCase().includes(locationTerm) ||
          p.city.toLowerCase().includes(locationTerm))
    );

    setFiltered(results);
  };

  const PropertyCard = ({ property }) => (
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 cursor-pointer">
      <div className="relative h-72 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-500"></div>
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-md">
          {property.famous && <Landmark className="w-4 h-4" />}
          {property.type}
        </div>
      </div>

      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{property.title}</h3>
        <div className="flex items-center gap-2 text-gray-500">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span className="text-sm">{property.location}</span>
        </div>
        <div className="flex items-center gap-4 pt-3 border-t border-gray-100 text-gray-600">
          {property.beds && (
            <div className="flex items-center gap-2">
              <Bed className="w-4 h-4" />
              <span className="text-sm font-medium">{property.beds} Beds</span>
            </div>
          )}
          {property.baths && (
            <div className="flex items-center gap-2">
              <Bath className="w-4 h-4" />
              <span className="text-sm font-medium">{property.baths} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Square className="w-4 h-4" />
            <span className="text-sm font-medium">{property.area} sqft</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3">
          <span className="text-2xl font-bold text-blue-600">{property.price}</span>
          <button className="flex items-center gap-2 text-blue-600 font-semibold hover:underline">
            View <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="properties" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-display text-gray-900">
            Explore <span className="text-blue-600">Properties</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mt-2">
            Find your perfect space by type or location.
          </p>
        </div>

        {/* 🔍 Unified Search Bar */}
        <div className="flex flex-col md:flex-row items-center gap-4 bg-white rounded-xl shadow-lg p-5 mb-12 border border-gray-100">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title or type (e.g., Villa, Apartment)"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          <div className="relative flex-1 w-full">
            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter city or location (e.g., Mumbai, Noida)"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md"
          >
            <Search className="w-5 h-5" /> Search
          </button>
        </div>

        {/* 🏡 Property Cards */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((property, index) => (
              <PropertyCard property={property} key={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl shadow-inner">
            <h3 className="text-2xl font-semibold text-gray-700">No properties found.</h3>
            <p className="text-gray-500 mt-2">Try changing your search terms or location.</p>
          </div>
        )}
      </div>
    </section>
  );
}
