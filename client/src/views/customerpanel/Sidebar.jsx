import React from "react";
import {
  LayoutDashboard,
  Briefcase,
  Building,
  Bookmark,
  User,
  HelpCircle,
  LogOut,
  X,
  ChevronRight,
  Mail,
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, active, onClick, isMobile }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-all duration-200 ${
      active
        ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    } ${isMobile ? "text-base" : "text-sm"}`}
  >
    <Icon size={isMobile ? 20 : 18} />
    <span className="font-medium">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto" />}
  </button>
);

export default function Sidebar({
  active,
  setActive,
  user,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
  onLogout,
}) {
  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "portfolio", label: "Portfolio", icon: Briefcase },
    { key: "properties", label: "Properties", icon: Building },
    { key: "saved", label: "Saved", icon: Bookmark },
    { key: "account", label: "Account", icon: User },
    { key: "support", label: "Support", icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 md:hidden ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <img
                  src="/favicon.ico"
                  alt="Spaceswala Logo"
                  className="w-4 h-4 object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Spaceswala
                </h1>
                <p className="text-xs text-gray-600">Customer Portal</p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-2">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.key}
                icon={item.icon}
                label={item.label}
                active={active === item.key}
                onClick={() => {
                  setActive(item.key);
                  setIsMobileSidebarOpen(false);
                }}
                isMobile={true}
              />
            ))}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-gray-200 space-y-3">
            {/* User Email */}
            <div className="flex items-center space-x-2 px-2 py-2 text-gray-600">
              <Mail size={14} />
              <span className="text-sm truncate">{user.email}</span>
            </div>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 rounded-md"
            >
              <LogOut size={18} />
              <span className="font-medium">Sign out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 flex-col">
        {/* Desktop Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <img
                src="/favicon.ico"
                alt="Spaceswala Logo"
                className="w-5 h-5 object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Spaceswala
              </h1>
              <p className="text-sm text-gray-600">Customer Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              active={active === item.key}
              onClick={() => setActive(item.key)}
              isMobile={false}
            />
          ))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-200 space-y-3">
          {/* User Email */}
          <div className="flex items-center space-x-2 px-2 py-1 text-gray-600">
            <Mail size={14} />
            <span className="text-sm truncate text-gray-500">{user.email}</span>
          </div>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 text-left text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 rounded-md text-sm"
          >
            <LogOut size={16} />
            <span className="font-medium">Sign out</span>
          </button>
        </div>
      </div>
    </>
  );
}
