import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Bookings from "./pages/Bookings";
import Leads from "./pages/Leads";
import Meetings from "./pages/Meetings";
import Payments from "./pages/Payments";
import Properties from "./pages/Properties";
import Notifications from "./pages/Notifications";
import API from "../../Api/axiosConfig";


import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import {
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaRupeeSign,
} from "react-icons/fa";

export default function DeveloperDashboard() {
  const [active, setActive] = useState("dashboard");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState({});
  const [loading, setLoading] = useState(true);

  const projectData = [
    { name: "Jan", sales: 2400 },
    { name: "Feb", sales: 1398 },
    { name: "Mar", sales: 9800 },
    { name: "Apr", sales: 3908 },
    { name: "May", sales: 4800 },
    { name: "Jun", sales: 3800 },
  ];

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard"); // Backend route: /api/developer/dashboard
      setDashboardData(res.data.data || {});
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <div className="p-4 sm:p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 min-h-screen">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Developer Dashboard
        </h1>
        <p className="text-gray-500 mt-2 md:mt-0">
          Welcome back! Here’s what’s happening today 👋
        </p>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Properties</p>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {dashboardData.totalProperties || 12}
              </h2>
            </div>
            <FaBuilding className="text-4xl text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Leads</p>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {dashboardData.totalLeads || 28}
              </h2>
            </div>
            <FaUsers className="text-4xl text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Upcoming Meetings</p>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {dashboardData.upcomingMeetings || 5}
              </h2>
            </div>
            <FaCalendarAlt className="text-4xl text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Pending Payments</p>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                ₹{dashboardData.pendingPayments || "4.5L"}
              </h2>
            </div>
            <FaRupeeSign className="text-4xl text-purple-500" />
          </div>
        </div>
      </section>

      {/* Chart & Projects */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Monthly Sales Overview
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={projectData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="sales" fill="#3b82f6" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-xl transition duration-300">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Recent Projects
          </h3>
          <ul className="space-y-4">
            {[
              { name: "Skyline Heights", status: "Ongoing", color: "blue" },
              { name: "Urban Vista", status: "Completed", color: "green" },
              { name: "Palm Residency", status: "Planning", color: "yellow" },
              { name: "Elite Enclave", status: "Ongoing", color: "blue" },
            ].map((proj, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2"
              >
                <span className="text-gray-800 dark:text-gray-100 font-medium">
                  {proj.name}
                </span>
                <span
                  className={`text-sm font-semibold text-${proj.color}-600 bg-${proj.color}-100 dark:bg-${proj.color}-900/40 px-3 py-1 rounded-full`}
                >
                  {proj.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );

  const renderMain = () => {
    switch (active) {
      case "dashboard":
        return renderDashboard();
      case "bookings":
        return <Bookings />;
      case "leads":
        return <Leads />;
      case "meetings":
        return <Meetings />;
      case "payments":
        return <Payments />;
      case "properties":
        return <Properties />;
      case "notifications":
        return <Notifications />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar
        active={active}
        setActive={setActive}
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300">
        <Topbar onMobileMenu={() => setIsMobileSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-6 text-gray-500 text-center animate-pulse">
              Loading dashboard...
            </div>
          ) : (
            renderMain()
          )}
        </main>
      </div>
    </div>
  );
}
