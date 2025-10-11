import React from "react";
import { Bell, User } from "lucide-react";

const Topbar = () => {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-3">
      <h1 className="text-xl font-semibold text-gray-800">Broker Dashboard</h1>
      <div className="flex items-center space-x-4">
        <Bell className="text-gray-600 cursor-pointer hover:text-teal-600" size={20} />
        <div className="flex items-center space-x-2">
          <User className="text-gray-600" size={20} />
          <span className="text-gray-800 font-medium">Aditya</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
