// Sidebar.jsx
import React, { useState } from "react";
import {
  BarChart2,
  TrendingUp,
  Home,
  Heart,
  User,
  Headset,
  LogOut,
} from "lucide-react";

const Sidebar = ({ active, setActive }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "portfolio", label: "Portfolio", icon: TrendingUp },
    { id: "properties", label: "My Properties", icon: Home },
    { id: "saved", label: "Saved Listings", icon: Heart },
    { id: "account", label: "My Account", icon: User },
    { id: "support", label: "Support", icon: Headset },
  ];

  const handleNavClick = (id) => {
    setActive(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="fixed top-4 left-4 md:hidden z-50 p-3 bg-gray-900 text-white rounded-full shadow-lg"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-1/2 -translate-y-1/2 z-40 transition-all duration-300
          ${isMobileOpen ? "opacity-100 block" : "hidden md:block opacity-100"}
        `}
      >
        <nav
          className={`flex flex-col space-y-6 px-3 py-4
            ${isMobileOpen ? "bg-white p-6 rounded-xl shadow-lg" : ""}
          `}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative group flex items-center space-x-3 px-2 py-2 cursor-pointer transition-all duration-300"
              >
                {/* Icon */}
                <Icon
                  size={20}
                  className={`transition-colors duration-300 ${
                    active === item.id
                      ? "text-blue-600"
                      : "text-gray-400 group-hover:text-blue-500"
                  }`}
                />
                {/* Label */}
                <span
                  className={`font-medium text-sm transition-colors duration-300 ${
                    active === item.id
                      ? "text-blue-600"
                      : "text-gray-400 group-hover:text-blue-500"
                  }`}
                >
                  {item.label}
                </span>

                {/* Underline effect */}
                <span
                  className={`absolute bottom-0 left-0 block h-[2px] bg-blue-500 transition-all duration-300
                    ${
                      active === item.id
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                ></span>
              </button>
            );
          })}

          {/* Logout at bottom */}
          <button className="relative group flex items-center space-x-3 px-2 py-2 cursor-pointer transition-all duration-300 mt-6">
            <LogOut
              size={20}
              className="text-red-500 group-hover:text-red-600 transition-colors duration-300"
            />
            <span className="text-red-500 group-hover:text-red-600 font-medium text-sm">
              Sign Out
            </span>
          </button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
