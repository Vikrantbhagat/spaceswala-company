import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Dashboard from "./Dashboard";
import Property from "./Property";
import Leads from "./Leads";
import Meetings from "./Meetings";

const BrokerPanel = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            {/* Use relative paths — NOT starting with / */}
            <Route path="/" element={<Dashboard />} />
            <Route path="property" element={<Property />} />
            <Route path="leads" element={<Leads />} />
            <Route path="meetings" element={<Meetings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default BrokerPanel;
