import React from "react";
import { MapPin } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Luxury Penthouse with Skyline Views",
    location: "Mumbai, Maharashtra",
    image:
      "https://i.pinimg.com/1200x/64/02/60/640260ce09f75e249da0ac9091abf94f.jpg",
    price: "₹8.5 Cr",
    type: "Residential",
  },
  {
    id: 2,
    title: "Smart Villa with Home Automation",
    location: "Bangalore, Karnataka",
    image:
      "https://i.pinimg.com/736x/ea/10/55/ea1055ed539c7d08f199ab351bb02296.jpg",
    price: "₹5.2 Cr",
    type: "Residential",
  },
  {
    id: 3,
    title: "Premium Retail Space",
    location: "Delhi, NCR",
    image:
      "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600",
    price: "₹12 Cr",
    type: "Commercial",
  },
  {
    id: 4,
    title: "Coastal Beachfront Plot",
    location: "Goa, Candolim Beach",
    image:
      "https://i.pinimg.com/736x/26/d8/30/26d830aad6666cfb41a2a81ccbb7fa14.jpg",
    price: "₹9.5 Cr",
    type: "Land Plot",
  },
  {
    id: 5,
    title: "Heritage Townhouse",
    location: "Kolkata, Alipore",
    image:
      "https://i.pinimg.com/1200x/68/a4/1f/68a41f18627ba8fa5988098d6fd07a6f.jpg",
    price: "₹5.5 Cr",
    type: "Townhouse",
  },
];

const PropertyCard = ({
  prop,
  heightClass,
  titleSize,
  paddingClass,
  className = "",
}) => (
  <div
    key={prop.id}
    className={`relative bg-white shadow-xl overflow-hidden transition-all duration-300 rounded-xl cursor-pointer group ${className}`}
  >
    {/* Property Image */}
    <div className={`relative ${heightClass} overflow-hidden`}>
      <img
        src={prop.image}
        alt={prop.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Transparent overlay with text animation */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent 
        transition-all duration-500 group-hover:from-white/80 group-hover:via-white/30 group-hover:to-transparent 
        flex flex-col justify-end ${paddingClass} text-gray-900`}
      >
        <div className="transition-transform duration-500 transform translate-y-full group-hover:translate-y-0">
          <span className="bg-blue-600 text-white px-3 py-1 text-xs font-medium rounded-full mb-2 inline-block">
            {prop.type}
          </span>
          <h3 className={`${titleSize} font-extrabold`}>{prop.title}</h3>
          <p className="flex items-center text-sm mt-1 font-light text-gray-700">
            <MapPin size={16} className="mr-1 opacity-70" /> {prop.location}
          </p>
          <p className="text-lg font-bold text-blue-700 mt-2">{prop.price}</p>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div className="p-4 bg-white rounded-b-xl border-t border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 truncate">
        {prop.title}
      </h3>
      <p className="text-sm text-gray-500">{prop.location}</p>
      <p className="text-base font-bold text-blue-600 mt-1">{prop.price}</p>
    </div>
  </div>
);

export default function FeaturedPropertyGrid() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6 font-sans">
      <h2 className="text-4xl font-bold text-gray-900 mb-10 border-b-4 border-blue-600/10 inline-block pb-1">
        Featured Properties
      </h2>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Large property left */}
        {properties[0] && (
          <PropertyCard
            prop={properties[0]}
            heightClass="h-[500px]"
            titleSize="text-3xl"
            paddingClass="p-6"
            className="lg:col-span-2"
          />
        )}

        {/* Smaller ones right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
          {properties.slice(1).map((prop) => (
            <PropertyCard
              key={prop.id}
              prop={prop}
              heightClass="h-[240px]"
              titleSize="text-lg"
              paddingClass="p-4"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
