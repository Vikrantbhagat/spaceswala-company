import React, { useState, useMemo, useRef } from "react";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  ArrowRight,
  Search,
  Landmark,
  DollarSign,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const allProperties = [
  {
    id: 1,
    image: "https://i.pinimg.com/1200x/36/a4/74/36a4743b0404a2bae459a021e2da4d78.jpg",
    title: "Luxury Sea-View Penthouse",
    location: "Mumbai, Bandra",
    price: "₹8.5 Cr",
    beds: 4,
    baths: 4,
    area: "3,200",
    type: "Apartment",
    famous: false,
    city: "Mumbai",
  },
  {
    id: 2,
    image: "https://i.pinimg.com/1200x/d8/18/b7/d818b7a63a20db75a7aa6a6b595b09dc.jpg",
    title: "Gateway Residence (Colaba)",
    location: "Mumbai, Colaba",
    price: "₹25 Cr",
    beds: 6,
    baths: 6,
    area: "6,000",
    type: "Villa",
    famous: true,
    city: "Mumbai",
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/60/2c/3c/602c3c87ef62b58f861619f59ca1770c.jpg",
    title: "BKC Commercial Tower Floor",
    location: "Mumbai, BKC",
    price: "₹40 Cr",
    beds: null,
    baths: null,
    area: "10,000",
    type: "Commercial",
    famous: false,
    city: "Mumbai",
  },
  {
    id: 4,
    image: "https://i.pinimg.com/736x/23/b4/46/23b44638f6ed5a5a42794850b83deedf.jpg",
    title: "Smart Villa with Home Automation",
    location: "Bangalore, Whitefield",
    price: "₹5.2 Cr",
    beds: 5,
    baths: 5,
    area: "4,500",
    type: "Villa",
    famous: false,
    city: "Bangalore",
  },
  {
    id: 5,
    image: "https://i.pinimg.com/1200x/cc/cf/74/cccf74efb13cff0251b8b54569961fe2.jpg",
    title: "Prestige Commercial Hub (MG Road)",
    location: "Bangalore, MG Road",
    price: "₹18 Cr",
    beds: null,
    baths: null,
    area: "8,500",
    type: "Commercial",
    famous: true,
    city: "Bangalore",
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/d5/26/b0/d526b09b72d750051b32a74675b2358c.jpg",
    title: "Premium Retail Space",
    location: "Delhi, Noida",
    price: "₹12 Cr",
    beds: null,
    baths: null,
    area: "6,000",
    type: "Commercial",
    famous: false,
    city: "Delhi",
  },
];

const PropertyCard = ({ property }) => {
  const amenities = [
    { icon: Bed, value: property.beds, label: "Beds" },
    { icon: Bath, value: property.baths, label: "Baths" },
    { icon: Square, value: property.area, label: "sqft" },
  ].filter((a) => a.value);

  return (
    <article className="group min-w-[350px] bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-200 flex-shrink-0">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {property.famous && (
          <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 text-xs font-semibold flex items-center gap-1">
            <Landmark className="w-3 h-3" /> Landmark
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 text-sm uppercase tracking-wider">
          {property.type}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 leading-tight group-hover:text-amber-600">
          {property.title}
        </h3>
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin className="w-4 h-4 text-amber-500 mr-1" />
          {property.location}
        </div>

        <div className="text-xl font-bold text-amber-600">{property.price}</div>

        {amenities.length > 0 && (
          <div className="flex gap-3 border-t border-gray-100 pt-3 text-gray-600 text-sm">
            {amenities.map((a, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <a.icon className="w-4 h-4 text-amber-500" />
                {a.value} {a.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const LuxuryPropertyShowcase = () => {
  const [scrollX, setScrollX] = useState(0);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -600, behavior: "smooth" });
    setScrollX(scrollRef.current.scrollLeft - 600);
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 600, behavior: "smooth" });
    setScrollX(scrollRef.current.scrollLeft + 600);
  };

  return (
    <section className="py-16 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Curated <span className="text-amber-500">Portfolio</span>
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore our premium assets — exclusive homes and commercial
            landmarks across top Indian cities.
          </p>
        </div>

        {/* Scroll Buttons */}
        <div className="relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-amber-100 transition z-10"
          >
            <ChevronLeft className="w-6 h-6 text-amber-600" />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto no-scrollbar gap-6 scroll-smooth pb-4"
          >
            {allProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-amber-100 transition z-10"
          >
            <ChevronRight className="w-6 h-6 text-amber-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LuxuryPropertyShowcase;
