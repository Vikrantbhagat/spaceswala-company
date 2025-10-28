// src/components/housekeeping/HouseKeepingDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import housekeepingData from "./HouseKeepingData";
import { ArrowLeft, CheckCircle } from "lucide-react";

const HouseKeepingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = housekeepingData.find((item) => item.id === parseInt(id));

  if (!service) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700">Service not found!</h2>
      </div>
    );
  }

  return (
    <div className="mt-20">
      {/* 🔙 Back Button */}
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          <ArrowLeft className="mr-2" size={20} /> Back
        </button>
      </div>

      {/* 🖼 Hero Image */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-center justify-center rounded-2xl shadow-lg max-w-6xl mx-auto"
        style={{
          backgroundImage: `url(${service.image})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>
        <motion.div
          className="relative z-10 text-center text-white px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-semibold mb-3">{service.title}</h1>
          <p className="text-lg text-gray-200">{service.duration}</p>
          <p className="text-yellow-400 text-2xl font-bold mt-2">₹{service.price}</p>
        </motion.div>
      </section>

      {/* 🧾 Description Section */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Description</h2>
        <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Included Features</h2>
        <ul className="grid sm:grid-cols-2 gap-3 text-gray-700">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <CheckCircle className="text-green-500" size={18} />
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default HouseKeepingDetails;
