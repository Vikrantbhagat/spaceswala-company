import React, { useState, useEffect } from "react";

const Leads = () => {
  const [leadsData, setLeadsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/leads") // replace with your backend endpoint
      .then((res) => res.json())
      .then((data) => {
        setLeadsData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch leads:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-600">Loading leads...</p>;
  if (!leadsData || leadsData.length === 0)
    return <p className="text-gray-600">No leads available.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {leadsData.map((lead) => (
        <div
          key={lead._id || lead.id}
          className="bg-white shadow rounded p-4 hover:shadow-lg transition"
        >
          <h3 className="font-bold text-lg mb-1">{lead.name}</h3>
          <p className="text-gray-700"><strong>Email:</strong> {lead.email}</p>
          <p className="text-gray-700"><strong>Phone:</strong> {lead.phone}</p>
          <p className="text-gray-700"><strong>Interest:</strong> {lead.interest}</p>
          <p className="text-gray-700">
            <strong>Assigned To:</strong> {lead.assignedToName || "Not assigned"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Leads;
