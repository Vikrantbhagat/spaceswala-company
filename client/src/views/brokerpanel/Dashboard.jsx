import React from "react";

const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Total Properties", count: 24 },
          { title: "Active Leads", count: 12 },
          { title: "Scheduled Meetings", count: 5 },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-gray-600">{card.title}</h3>
            <p className="text-3xl font-bold text-teal-600 mt-2">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
