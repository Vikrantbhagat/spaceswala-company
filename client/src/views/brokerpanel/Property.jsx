import React, { useEffect, useState } from "react";
import API from "../../Api/axiosConfig";

const Property = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/properties")
      .then((res) => {
        setProperties(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch properties:", err);
        setError("Failed to load properties");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-500">Loading properties...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-gray-700">Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <div
            key={prop._id}
            className="bg-white p-4 rounded-lg shadow-md border border-gray-200 hover:shadow-xl transition relative"
          >
            {/* Status Badge */}
            <span
              className={`absolute top-3 right-3 px-2 py-1 rounded text-sm font-semibold ${
                prop.status === "available" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
              }`}
            >
              {prop.status.toUpperCase()}
            </span>

            {/* Image */}
            {prop.images && prop.images.length > 0 && (
              <img
                src={prop.images[0]}
                alt={prop.title}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
            )}

            <h3 className="text-lg font-semibold text-gray-800">{prop.title}</h3>
            <p className="text-gray-600 mb-1">{prop.description}</p>
            <p className="text-gray-500 text-sm mb-2">{prop.location}</p>
            <p className="text-blue-600 font-bold text-lg">₹ {prop.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Property;
