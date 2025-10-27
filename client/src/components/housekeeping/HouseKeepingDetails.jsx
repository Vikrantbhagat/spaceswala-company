import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import housekeepingData from "./HouseKeepingData";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const HouseKeepingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const service = housekeepingData.find((item) => item.id === parseInt(id));

  if (!service) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl text-gray-700">Service not found!</h2>
      </div>
    );
  }

  return (
    <div className="mt-20 max-w-6xl mx-auto px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-yellow-600 mb-6 hover:underline"
      >
        <ArrowLeft size={20} /> Back
      </button>

      {/* Image Section */}
      <div className="relative mb-10">
        <motion.img
          src={service.image}
          alt={service.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full h-[60vh] object-cover rounded-2xl shadow-lg"
        />

        {/* ✅ View Full Button */}
        <button
          onClick={() => setSelectedImage(service.image)}
          className="absolute top-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:bg-yellow-700 transition-all"
        >
          View Full
        </button>

        {/* Image Gallery */}
        {service.gallery && (
          <div className="absolute bottom-4 left-4 flex gap-3 bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-md">
            {service.gallery.slice(0, 4).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-20 h-16 object-cover rounded-md hover:scale-105 transition-transform cursor-pointer"
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ✅ Fullscreen Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full view"
            className="max-w-6xl max-h-[90vh] rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="space-y-10">
        {/* Overview */}
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h1 className="text-3xl font-semibold mb-4 text-gray-800">
            {service.title}
          </h1>
          <p className="text-gray-600 mb-6">{service.description}</p>
          <p className="text-lg text-yellow-700 font-medium mb-4">
            ₹{service.price} • {service.duration} ({service.type})
          </p>
        </div>

        {/* What Is Section */}
        <div className="bg-white shadow-md rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">
            What Is Home Deep Cleaning Services in Pune?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Home deep cleaning in Pune ensures every corner of your home is
            spotless — from furniture and curtains to floors and kitchens. Our
            professionals use eco-friendly chemicals and industrial-grade
            equipment to remove dirt, grime, and bacteria, ensuring a fresh and
            hygienic living space.
          </p>
        </div>

        {/* Benefits */}
        {service.benefits && (
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">
              Benefits of Professional Home Cleaning Services
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              {service.benefits.map((b, index) => (
                <li key={index}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        {/* How It Works */}
        {service.howItWorks && (
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">
              How It Works
            </h2>
            <ol className="list-decimal list-inside text-gray-600 space-y-2">
              {service.howItWorks.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        {/* ✅ Delightful Cleaning Section */}
        <div className="bg-pink-50 py-16 mt-10 rounded-2xl shadow-md">
          <div className="text-center mb-10">
            <p className="text-sm text-pink-600 font-semibold uppercase tracking-wider">
              Healthier and Cleaning Home
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              Consistently delightful cleaning service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-8">
            {/* Card 1 */}
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
                alt="Top Rated"
                className="mx-auto mb-4 w-28 h-28 object-contain"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Top Rated
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Card 2 */}
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4206/4206277.png"
                alt="Delightful Customer Service"
                className="mx-auto mb-4 w-28 h-28 object-contain"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Delightful Customer Service
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Card 3 */}
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3480/3480556.png"
                alt="Trusted Professionals"
                className="mx-auto mb-4 w-28 h-28 object-contain"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Trusted Professionals
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Card 4 */}
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4149/4149634.png"
                alt="Positive Impact"
                className="mx-auto mb-4 w-28 h-28 object-contain"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Positive Impact
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white shadow-md rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">
            Key Features
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            {service.features.map((f, index) => (
              <li key={index}>{f}</li>
            ))}
          </ul>
        </div>

        {/* Scope of Work */}
        {service.scopeOfWork && (
          <div className="bg-white shadow-md rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">
              Scope of Work
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              {service.scopeOfWork.map((item, index) => (
                <li key={index}>
                  <strong className="text-gray-700">{item.title}:</strong>{" "}
                  {item.details}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA */}
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
          <a
            href="/contact"
            className="bg-yellow-500 text-white px-6 py-3 rounded-full font-medium hover:bg-yellow-600 transition-all"
          >
            Book This Service
          </a>
        </div>
      </div>
    </div>
  );
};

export default HouseKeepingDetail;
