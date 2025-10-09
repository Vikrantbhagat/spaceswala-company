import React, { useState, useMemo, useEffect } from "react";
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
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLocation, setActiveLocation] = useState('All');
  const [textColor, setTextColor] = useState("text-black"); // Default

  // Generate unique list of locations for filter buttons
  const allLocations = useMemo(() => {
    const locations = allProperties.map(p => p.city);
    return ["All", ...new Set(locations)];
  }, []);

  // Detect parent div background color and set text color dynamically
  useEffect(() => {
    const parentDiv = document.getElementById("properties");
    if (parentDiv) {
      const bg = window.getComputedStyle(parentDiv).backgroundColor;
      const rgb = bg.match(/\d+/g);
      const r = parseInt(rgb[0], 10);
      const g = parseInt(rgb[1], 10);
      const b = parseInt(rgb[2], 10);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      setTextColor(brightness > 150 ? "text-black" : "text-white");
    }
  }, []);

  const filteredProperties = useMemo(() => {
    return allProperties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = activeLocation === 'All' || property.city === activeLocation;
      return matchesSearch && matchesLocation;
    });
  }, [searchTerm, activeLocation]);

  const PropertyCard = ({ property, index }) => {
    const delay = index * 0.1;
    return (
      <div
        key={property.title}
        className={`group relative rounded-xl overflow-hidden shadow-xl border border-gray-100 transition-all duration-500 transform translate-y-0 hover:-translate-y-1 ${textColor}`}
        style={{ animation: `fadeInUp 0.6s ease-out forwards`, animationDelay: `${delay}s`, opacity: 0 }}
      >
        <div className="relative h-72 overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/6b7280/ffffff?text=Image+Unavailable"; }}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-500 z-10 pointer-events-none"></div>
          <div className="absolute inset-x-0 bottom-0 p-6 z-20 flex flex-col justify-end h-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <div className="flex items-center justify-between pt-4 border-t border-white/20">
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                {property.price}
              </span>
              <button className="flex items-center gap-2 text-white font-semibold px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300">
                View <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-md">
            {property.famous && <Landmark className="w-4 h-4" />}
            {property.type}
          </div>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <h3 className={`text-xl font-bold line-clamp-1 ${textColor}`}>
              {property.title}
            </h3>
            <div className={`flex items-center gap-2 mt-1 ${textColor}`}>
              <MapPin className="w-4 h-4 text-blue-500" />
              <span className="text-sm">{property.location}</span>
            </div>
          </div>
          <div className={`flex items-center gap-4 pt-3 border-t border-gray-100 ${textColor}`}>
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
        </div>
      </div>
    );
  };

  return (
    <section id="properties" className="py-20 bg-purple-200">
      <style jsx="true">{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 space-y-4">
          <h2 className={`text-4xl md:text-5xl font-bold text-center md:text-left ${textColor}`}>
            Featured <span className="text-blue-600">Listings</span>
          </h2>
          <p className={`text-xl text-center md:text-left max-w-3xl mx-auto md:mx-0 ${textColor}`}>
            Handpicked premium properties for discerning buyers across major cities.
          </p>
        </div>

        {/* Search and Location Filters */}
        <div className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-grow max-w-lg">
            <input
              type="text"
              placeholder="Search by title or type (e.g., Villa, Penthouse)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-md"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <div className="flex flex-wrap gap-2 justify-center md:justify-end">
            {allLocations.map(location => (
              <button
                key={location}
                onClick={() => setActiveLocation(location)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 shadow-md ${
                  activeLocation === location
                    ? 'bg-blue-600 text-white shadow-blue-500/50'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {location}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProperties.map((property, index) => (
              <PropertyCard property={property} index={index} key={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl shadow-inner">
            <h3 className="text-2xl font-semibold text-gray-700">No properties found.</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search term or selecting a different location.</p>
          </div>
        )}
      </div>
    </section>
  );
}
