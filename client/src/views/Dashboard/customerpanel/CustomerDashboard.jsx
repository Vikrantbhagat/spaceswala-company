// CustomerDashboard.jsx

import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Portfolio from "./Portfolio";
import Properties from "./Properties";
import Saved from "./Saved";
import Account from "./Account";
import Support from "./Support";
import { Menu } from "lucide-react";

const mockUserData = { name: "Aditya S." };

export default function CustomerDashboard() {
  const [active, setActive] = useState("dashboard");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // 👇 Reset scroll when switching tabs
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [active]);

  const renderContent = () => {
    switch (active) {
      case "dashboard": return <Dashboard />;
      case "portfolio": return <Portfolio />;
      case "properties": return <Properties />;
      case "saved": return <Saved />;
      case "account": return <Account />;
      case "support": return <Support />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="relative min-h-screen">
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <Sidebar 
        active={active}
        setActive={setActive}
        user={mockUserData}
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
      />

      <main className="ml-0 md:ml-64 p-6 bg-gray-50 min-h-screen transition-all duration-300">
        {/* Mobile Header */}
        <div className="flex items-center justify-between md:hidden mb-6">
          <h1 className="text-xl font-bold text-gray-900">Spaceswala</h1>
          <button 
            className="p-2 rounded-full bg-blue-600 text-white"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>

        {renderContent()}
      </main>
    </div>
  );
}
