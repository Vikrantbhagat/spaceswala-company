import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Building2, Users, Calendar, LogOut } from "lucide-react";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", path: "/brokerpanel", icon: <Home size={18} /> },
    { name: "Properties", path: "/brokerpanel/property", icon: <Building2 size={18} /> },
    { name: "Leads", path: "/brokerpanel/leads", icon: <Users size={18} /> },
    { name: "Meetings", path: "/brokerpanel/meetings", icon: <Calendar size={18} /> },
  ];

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <div className="px-6 py-4 text-2xl font-bold text-teal-600 border-b">
        BrokerPanel
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? "bg-teal-100 text-teal-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <button className="m-4 flex items-center space-x-2 text-gray-600 hover:text-red-500 transition">
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
