import React from "react";
import { Home, Users, Calendar, DollarSign, Building, Bell, Clipboard } from "lucide-react";

const Sidebar = ({ active, setActive, isMobileSidebarOpen, setIsMobileSidebarOpen }) => {
  const items = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { id: "bookings", label: "Bookings", icon: <Clipboard size={18} /> },
    { id: "leads", label: "Leads", icon: <Users size={18} /> },
    { id: "meetings", label: "Meetings", icon: <Calendar size={18} /> },
    { id: "payments", label: "Payments", icon: <DollarSign size={18} /> },
    { id: "properties", label: "Properties", icon: <Building size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:h-screen md:fixed md:left-0 md:top-0 bg-white border-r border-gray-100 z-20 p-4">
        <div className="text-indigo-600 font-semibold text-lg mb-6">Developer Panel</div>
        <nav className="space-y-2">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => setActive(it.id)}
              className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                active === it.id ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-indigo-50"
              }`}
            >
              {it.icon}
              <span>{it.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile slide-in */}
      <div className={`fixed inset-0 z-30 md:hidden ${isMobileSidebarOpen ? "block" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black transition-opacity ${isMobileSidebarOpen ? "opacity-40" : "opacity-0"}`}
          onClick={() => setIsMobileSidebarOpen(false)}
        />
        <aside className={`absolute left-0 top-0 bottom-0 w-64 bg-white p-4 transform transition-transform ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="text-indigo-600 font-semibold text-lg mb-6">Developer Panel</div>
          <nav className="space-y-2">
            {items.map((it) => (
              <button
                key={it.id}
                onClick={() => { setActive(it.id); setIsMobileSidebarOpen(false); }}
                className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  active === it.id ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-indigo-50"
                }`}
              >
                {it.icon}
                <span>{it.label}</span>
              </button>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
