import React, { useEffect, useState } from "react";
import API from "../../../Api/axiosConfig";

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchProperties(); }, []);

  const fetchProperties = async () => {
    try {
      const res = await API.get("/properties");
      setProperties(res.data.data || res.data || []);
    } catch (err) { console.error("Properties fetch:", err); } finally { setLoading(false); }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Properties</h3>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((p) => (
            <div key={p._id} className="bg-white rounded-lg shadow p-4 border border-gray-100">
              <img src={p.images?.[0]?.url || "https://placehold.co/600x400"} alt={p.name} className="h-40 w-full object-cover rounded mb-3"/>
              <h4 className="font-semibold">{p.name}</h4>
              <div className="text-sm text-gray-500">{p.location}</div>
              <div className="mt-2 text-sm">Units: {p.totalUnits}</div>
              <div className="mt-2 text-indigo-600 font-semibold">Status: {p.status}</div>
            </div>
          ))}
          {properties.length === 0 && <div className="text-gray-500">No properties yet</div>}
        </div>
      )}
    </div>
  );
};

export default Properties;
