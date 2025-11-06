import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      // ✅ Correct backend endpoint
      const res = await API.get("/developer/developerproperties");
      setProperties(res.data.data || []);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError("Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-gray-500 text-center py-10">Loading properties...</div>;
  }

  if (error) {
    return <div className="text-red-600 text-center py-10">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8">🏡 Developer Properties</h2>

        {properties.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">No properties found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100 overflow-hidden"
              >
                {/* ✅ Handle images safely */}
                <img
                  src={
                    p.images && p.images.length > 0
                      ? p.images[0]
                      : "https://placehold.co/600x400?text=No+Image"
                  }
                  alt={p.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{p.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{p.location}</p>

                  <div className="flex justify-between items-center text-sm text-gray-700 mb-2">
                    <span>Type: {p.propertyType}</span>
                    <span>Units: {p.totalUnits}</span>
                  </div>

                  <div className="text-indigo-600 font-semibold mb-2">
                    Price Range: {p.priceRange || "N/A"}
                  </div>

                  <div className="text-sm text-gray-700 line-clamp-2 mb-3">
                    {p.description || "No description available"}
                  </div>

                  <div
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      p.status === "Available"
                        ? "bg-green-100 text-green-700"
                        : p.status === "Under Construction"
                        ? "bg-yellow-100 text-yellow-700"
                        : p.status === "Sold"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {p.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
