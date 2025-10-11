import React, { useState, useEffect } from "react";

const Property = () => {
  const [propertiesData, setPropertiesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/properties") // your backend endpoint
      .then((res) => res.json())
      .then((data) => {
        // since your backend already returns an array, no need for .data
        setPropertiesData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch properties:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-600">Loading properties...</p>;
  if (!propertiesData.length) return <p className="text-gray-600">No properties found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {propertiesData.map((property) => (
        <div
          key={property._id}
          className="bg-white shadow rounded p-4 hover:shadow-lg transition"
        >
          <img
            src={(property.images && property.images[0]) || "https://via.placeholder.com/150"}
            alt={property.title || "Property Image"}
            className="w-full h-40 object-cover rounded mb-2"
          />
          <h3 className="font-bold text-lg mb-1">{property.title}</h3>
          <p className="text-gray-700"><strong>Location:</strong> {property.location}</p>
          <p className="text-teal-600 font-semibold"><strong>Price:</strong> ₹{property.price.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default Property;
