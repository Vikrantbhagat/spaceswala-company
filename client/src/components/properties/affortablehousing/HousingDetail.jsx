// src/components/affordable/AffordableDetail.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import affordableData from "./AffordableData";
import {
  ArrowLeft,
  MapPin,
  Home,
  Bath,
  Maximize,
  Coins,
  Percent,
  Clock,
} from "lucide-react"; // added Coins, Percent, Clock icons

const AffordableDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = affordableData.find((p) => p.id.toString() === id);

  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(10);
  const [tenure, setTenure] = useState(30);

  const monthlyRate = rate / 12 / 100;
  const months = tenure * 12;

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayable = emi * months;
  const interestAmount = totalPayable - principal;

  if (!property) {
    return <div className="text-center text-red-600 py-20">Property not found.</div>;
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 font-sans">
      {/* Property Image */}
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-[70vh] object-cover"
        />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white/80 hover:bg-white text-gray-700 px-4 py-2 rounded-full shadow-lg flex items-center"
        >
          <ArrowLeft className="mr-2" size={18} /> Back
        </button>
      </div>

      {/* Property Details */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-semibold mb-4">{property.title}</h1>
        <p className="text-gray-600 mb-6">{property.description}</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin size={18} className="text-blue-600" /> {property.location}
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Home size={18} className="text-green-600" /> {property.bedrooms} BHK
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Bath size={18} className="text-yellow-600" /> {property.bathrooms} Bathrooms
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Maximize size={18} className="text-purple-600" /> {property.area} sqft
          </div>
        </div>

        <p className="text-2xl text-indigo-600 font-bold mb-8">
          Price: ₹{property.price} L
        </p>

        <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition mb-16">
          Book a Visit
        </button>

        {/* Home Loan EMI Calculator */}
        <section className="bg-gray-50 py-12">
          <h2 className="text-3xl font-semibold text-center mb-8">
            Home Loan EMI Calculator
          </h2>

          <div className="bg-white p-8 rounded-2xl shadow-md max-w-3xl mx-auto space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex flex-col">
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <Coins size={18} className="text-green-600" /> Principal Amount
                </label>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="flex flex-col">
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <Percent size={18} className="text-red-600" /> Interest Rate (% p.a)
                </label>
                <input
                  type="number"
                  value={rate}
                  step="0.01"
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="flex flex-col">
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                  <Clock size={18} className="text-blue-600" /> Tenure (Years)
                </label>
                <input
                  type="number"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
            </div>

            <div className="bg-gray-100 p-6 rounded-lg text-center space-y-3">
              <p className="text-lg font-medium">Your Equated Monthly Instalment (EMI) is</p>
              <h3 className="text-3xl font-bold text-indigo-600">₹{Math.round(emi).toLocaleString()}</h3>

              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center">
                  <Coins size={20} className="text-green-600 mb-1" />
                  <p className="text-gray-500 text-sm">Principal Amount</p>
                  <p className="font-semibold text-lg">₹{principal.toLocaleString()}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center">
                  <Percent size={20} className="text-red-600 mb-1" />
                  <p className="text-gray-500 text-sm">Interest Amount</p>
                  <p className="font-semibold text-lg">₹{Math.round(interestAmount).toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                <p>Total Amount Payable: ₹{Math.round(totalPayable).toLocaleString()}</p>
                <p className="mt-1">*Indicative interest rates for calculation only.</p>
              </div>

              <button className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                Apply Now
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AffordableDetail;
