// Sidebar.jsx
import React from "react";
import { 
  BarChart2, TrendingUp, Home, Heart, User, Headset, LogOut, UserCircle, X 
} from "lucide-react";

const Sidebar = ({ active, setActive, user, isMobileSidebarOpen, setIsMobileSidebarOpen }) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <BarChart2 size={18} /> },
    { id: "portfolio", label: "Portfolio Insights", icon: <TrendingUp size={18} /> },
    { id: "properties", label: "My Properties", icon: <Home size={18} /> },
    { id: "saved", label: "Saved Listings", icon: <Heart size={18} /> },
    { id: "account", label: "My Account", icon: <User size={18} /> },
    { id: "support", label: "Support & Help", icon: <Headset size={18} /> },
  ];

  const handleNavClick = (id) => {
    setActive(id);
    if (isMobileSidebarOpen) setIsMobileSidebarOpen(false);
  };

  return (
    <aside
      className={`w-64 bg-gray-900 shadow-2xl h-screen overflow-y-auto fixed left-0 top-0 flex flex-col z-50 text-white 
        transform transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:shadow-xl`}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-700 bg-gray-800 sticky top-0 z-20 flex items-center justify-between"> 
        <h1 className="text-2xl font-extrabold text-blue-400">Spaceswala</h1>
        <button
          className="md:hidden text-gray-300 hover:text-white p-2 rounded-full"
          onClick={() => setIsMobileSidebarOpen(false)}
        >
          <X size={24} />
        </button>
      </div>

      {/* Profile */}
      <div className="px-6 pb-5 pt-3 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <UserCircle size={40} className="text-blue-400" />
          <div>
            <p className="text-lg font-bold">{user.name}</p>
            <p className="text-sm text-green-400">Investor</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
              ${active === item.id
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                : "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
              }`}
          >
            {item.icon}
            <span className="ml-3">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-4 py-6 border-t border-gray-700 mt-auto">
        <button className="flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-gray-800">
          <LogOut size={18} />
          <span className="ml-3">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
