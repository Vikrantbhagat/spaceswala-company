// src/components/affordable/AffordableHousing.jsx
import React, { useState } from "react";
import affordableData from "./AffordableData";
import {
  MapPin,
  Home,
  Bath,
  Maximize,
  CheckCircle2,
  ShieldCheck,
  Trees,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const AffordableHousing = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = affordableData.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full font-sans">
      {/* Hero Section */}
      <div
        className="h-screen w-full text-white bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/35/04/2a/35042a4816e3dc44fb8f7a96ce8339b9.jpg')",
        }}
      >
        <div className="text-center px-6 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight text-blue-100 drop-shadow-lg">
            <span className="text-yellow-400">Find</span> modern, <br />
            affordable homes — <br />
            available anytime.
          </h1>
          <p className="text-lg font-normal mb-8 text-blue-50">
            It’s your home. Take the keys.
          </p>
        </div>
      </div>

      {/* Listings Section */}
      <section className="bg-gray-50 text-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-10">
            Explore Affordable Projects
          </h2>

          {filtered.length === 0 ? (
            <p className="text-center text-gray-500 font-normal">
              No results found for “{search}”
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item) => (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                >
                  <div
                    className="relative cursor-pointer"
                    onClick={() => navigate(`/affordable/${item.id}`)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-56 object-cover rounded-t-2xl"
                    />
                    <div className="absolute top-2 right-2 bg-yellow-400 text-gray-900 text-xs px-2 py-1 rounded-md shadow-md font-normal">
                      {item.area} sq.ft
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm flex items-center gap-1 mb-2 font-normal">
                      <MapPin size={15} /> {item.location}
                    </p>

                    {/* Property Info */}
                    <div className="flex justify-between text-gray-700 text-sm mb-3 font-normal">
                      <span className="flex items-center gap-1">
                        <Home size={15} /> {item.bedrooms} BHK
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath size={15} /> {item.bathrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Maximize size={15} /> {item.area} sq.ft
                      </span>
                    </div>

                    {/* Feature Points */}
                    <ul className="text-gray-600 text-sm space-y-1 mb-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-green-500" />
                        Prime Location
                      </li>
                      <li className="flex items-center gap-2">
                        <ShieldCheck size={15} className="text-indigo-500" />
                        24x7 Security
                      </li>
                      <li className="flex items-center gap-2">
                        <Trees size={15} className="text-emerald-500" />
                        Green Spaces
                      </li>
                      <li className="flex items-center gap-2">
                        <Building2 size={15} className="text-yellow-500" />
                        Modern Amenities
                      </li>
                    </ul>

                    <div className="flex justify-between items-center">
                      <p className="text-indigo-600 font-semibold text-lg">
                        ₹{item.price} L
                      </p>
                      <button
                        onClick={() => navigate(`/affordable/${item.id}`)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm font-normal transition"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-10">
            Our Growing Footprint Across India
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-4">
              <h3 className="text-5xl font-bold text-yellow-400">203</h3>
              <p className="text-lg font-medium mt-2">
                Branches Across <br /> 18 States of India
              </p>
            </div>

            <div className="p-4">
              <h3 className="text-5xl font-bold text-yellow-400">85,000+</h3>
              <p className="text-lg font-medium mt-2">Happy Customers</p>
            </div>

            <div className="p-4">
              <h3 className="text-5xl font-bold text-yellow-400">9,374+ Cr</h3>
              <p className="text-lg font-medium mt-2">
                Asset Under Management (AUM)
              </p>
            </div>

            <div className="p-4">
              <h3 className="text-5xl font-bold text-yellow-400">4,000+</h3>
              <p className="text-lg font-medium mt-2">Employees</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AffordableHousing;
