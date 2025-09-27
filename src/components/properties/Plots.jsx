import React, { useState } from "react";
import { MapPin, DollarSign, Ruler } from "lucide-react";

// Import images
import plot1 from "../../assets/plots/plot1.png";
import plot2 from "../../assets/plots/plot2.png";
import plot3 from "../../assets/plots/plot3.png";
import plot4 from "../../assets/plots/plot4.png";

const plots = [
  {
    id: 1,
    name: "Premium Residential Plot",
    location: "Pune, Maharashtra",
    price: "₹45 Lakhs",
    size: "2500 sq.ft",
    image: plot1,
    description: "A premium residential plot located in Pune with excellent connectivity and amenities.",
  },
  {
    id: 2,
    name: "Luxury Farm Plot",
    location: "Nashik, Maharashtra",
    price: "₹32 Lakhs",
    size: "3200 sq.ft",
    image: plot2,
    description: "A spacious luxury farm plot in Nashik, ideal for investment or personal use.",
  },
  {
    id: 3,
    name: "Commercial Roadside Plot",
    location: "Mumbai, Maharashtra",
    price: "₹1.2 Cr",
    size: "1500 sq.ft",
    image: plot3,
    description: "Commercial plot on a busy roadside in Mumbai, perfect for shops or offices.",
  },
  {
    id: 4,
    name: "Eco-Friendly Green Plot",
    location: "Lonavala, Maharashtra",
    price: "₹28 Lakhs",
    size: "2800 sq.ft",
    image: plot4,
    description: "Eco-friendly plot surrounded by greenery in Lonavala, great for residential purposes.",
  },
];

function Plots() {
  const [selectedPlot, setSelectedPlot] = useState(null);

  return (
    <section className="px-6 sm:px-12 py-16 bg-gray-50 min-h-screen">
      {!selectedPlot ? (
        <>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Explore Our <span className="text-blue-700">Plots</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {plots.map((plot) => (
              <div
                key={plot.id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={plot.image}
                  alt={plot.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 space-y-2">
                  <h3 className="text-lg font-semibold text-gray-800">{plot.name}</h3>
                  <div className="flex items-center text-gray-600 gap-2">
                    <MapPin size={16} /> {plot.location}
                  </div>
                  <div className="flex justify-between text-gray-700 font-medium mt-2">
                    <span className="flex items-center gap-1">
                      <DollarSign size={16} /> {plot.price}
                    </span>
                    <span className="flex items-center gap-1">
                      <Ruler size={16} /> {plot.size}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedPlot(plot)}
                    className="w-full py-2 mt-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden p-6">
          <button
            onClick={() => setSelectedPlot(null)}
            className="mb-6 text-blue-700 hover:underline"
          >
            &larr; Back
          </button>

          <img
            src={selectedPlot.image}
            alt={selectedPlot.name}
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            {selectedPlot.name}
          </h2>
          <p className="text-gray-700 mb-4">{selectedPlot.description}</p>
          <div className="flex items-center text-gray-600 gap-4 mb-2">
            <MapPin size={16} /> {selectedPlot.location}
          </div>
          <div className="flex gap-6 text-gray-700 font-medium">
            <span className="flex items-center gap-1">
              <DollarSign size={16} /> {selectedPlot.price}
            </span>
            <span className="flex items-center gap-1">
              <Ruler size={16} /> {selectedPlot.size}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Plots;
