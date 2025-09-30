// import React, { useState } from "react";
// import {
//   DollarSign,
//   Home,
//   TrendingUp,
//   User,
//   ShoppingBag,
//   Key,
//   Calendar,
//   Search,
//   ChevronDown,
//   MapPin,
//   BarChart2,
//   LogOut,
//   Heart,
//   UserCircle,
//   Headset, // New icon for Support
//   Menu, // Added for mobile menu toggle
//   X // Added for close button
// } from "lucide-react";

// // --- Mock Data ---
// const mockUserData = {
//   name: "Aditya S.",
//   totalPortfolioValue: "₹ 5.5 Cr",
//   netGainSinceLastYear: "↑ 18.5%",
//   totalProperties: 3,
// };

// const mockProperties = [
//   { id: 1, title: "Luxury Sky Villa", location: "Mumbai, MH", price: "₹ 5.5 Cr", type: "Apartment", status: "Owned", date: "2020-03-15", image: "https://images.unsplash.com/photo-1583608240008-251f0340578e?auto=compress&cs=tinysrgb&w=800", },
//   { id: 2, title: "Modern Row House", location: "Bangalore, KA", price: "₹ 2.1 Cr", type: "Row House", status: "Viewing Scheduled", date: "2023-11-20", image: "https://images.unsplash.com/photo-1518780780287-f8cc0af4a0f4?auto=compress&cs=tinysrgb&w=800", },
//   { id: 3, title: "Residential Plot", location: "Gurgaon, HR", price: "₹ 85 Lac", type: "Plot", status: "Saved", date: "2024-01-05", image: "https://images.unsplash.com/photo-1549419163-bb406180a672?auto=compress&cs=tinysrgb&w=800", },
//   { id: 4, title: "Commercial Space", location: "Pune, MH", price: "₹ 1.2 Cr", type: "Commercial", status: "In Transaction", date: "2024-06-01", image: "https://images.unsplash.com/photo-1502470716616-24e0b5d92e07?auto=compress&cs=tinysrgb&w=800", },
//   // Additional mock data for scrolling test
//   { id: 5, title: "Hill View Retreat", location: "Ooty, TN", price: "₹ 90 Lac", type: "Row House", status: "Saved", date: "2024-07-10", image: "https://images.unsplash.com/photo-1549419163-bb406180a672?auto=compress&cs=tinysrgb&w=800", },
//   { id: 6, title: "Urban Loft Apartment", location: "Chennai, TN", price: "₹ 1.5 Cr", type: "Apartment", status: "Owned", date: "2021-09-01", image: "https://images.unsplash.com/photo-1583608240008-251f0340578e?auto=compress&cs=tinysrgb&w=800", },
// ];

// const actionButtons = [
//   { label: "Buy Property", icon: <ShoppingBag size={18} />, color: "bg-blue-600", hover: "hover:bg-blue-700" },
//   { label: "Sell Existing", icon: <DollarSign size={18} />, color: "bg-red-600", hover: "hover:bg-red-700" },
//   { label: "Rent Out", icon: <Key size={18} />, color: "bg-teal-600", hover: "hover:bg-teal-700" },
// ];

// const propertyTypes = ["All Types", "Apartment", "Row House", "Plot", "Commercial"];
// const propertyStatus = ["All Status", "Owned", "Saved", "Viewing Scheduled", "In Transaction"];

// // --- Sidebar Component ---
// const Sidebar = ({ active, setActive, user, isMobileSidebarOpen, setIsMobileSidebarOpen }) => {
//   const navItems = [
//     { id: "dashboard", label: "Dashboard", icon: <BarChart2 size={18} /> },
//     { id: "portfolio", label: "Portfolio Insights", icon: <TrendingUp size={18} /> },
//     { id: "properties", label: "My Properties", icon: <Home size={18} /> },
//     { id: "saved", label: "Saved Listings", icon: <Heart size={18} /> },
//     { id: "account", label: "My Account", icon: <User size={18} /> },
//     // Added Support as an important customer utility
//     { id: "support", label: "Support & Help", icon: <Headset size={18} /> },
//   ];

//   const handleNavClick = (id) => {
//     setActive(id);
//     // Close sidebar after clicking on mobile
//     if (isMobileSidebarOpen) {
//       setIsMobileSidebarOpen(false);
//     }
//   };

//   return (
//     // Responsive Sidebar adjustments:
//     // 1. Fixed position and full height (h-screen)
//     // 2. Hidden by default on mobile (translate-x-full) and visible on desktop (md:translate-x-0)
//     // 3. Conditional class based on state (isMobileSidebarOpen)
//     <aside
//       className={`
//         w-64 bg-gray-900 shadow-2xl h-screen overflow-y-auto fixed left-0 top-0 flex flex-col z-50 text-white 
//         transform transition-transform duration-300 ease-in-out
//         ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
//         md:translate-x-0 md:shadow-xl
//       `}
//     >
      
//       {/* Brand & Mobile Close Button (Logo Area) */}
//       <div className="px-6 py-5 border-b border-gray-700 bg-gray-800 sticky top-0 z-20 flex items-center justify-between"> 
//         <h1 className="text-2xl font-extrabold text-blue-400">Spaceswala</h1>
//         {/* Mobile close button */}
//         <button
//           className="md:hidden text-gray-300 hover:text-white p-2 rounded-full transition-colors"
//           onClick={() => setIsMobileSidebarOpen(false)}
//         >
//           <X size={24} />
//         </button>
//       </div>

//       {/* Customer Profile Details - Prominently displayed */}
//       <div className="px-6 pb-5 pt-3 bg-gray-800 border-b border-gray-700">
//           <div className="flex items-center space-x-3">
//               <UserCircle size={40} className="text-blue-400" />
//               <div>
//                   <p className="text-lg font-bold">{user.name}</p>
//                   <p className="text-sm text-green-400 flex items-center">
//                     <TrendingUp size={14} className="mr-1" /> {user.netGainSinceLastYear} YOY
//                   </p>
//               </div>
//           </div>
//       </div>


//       {/* Navigation */}
//       <nav className="flex-1 px-4 py-6 space-y-1">
//         {navItems.map((item) => (
//           <button
//             key={item.id}
//             onClick={() => handleNavClick(item.id)}
//             className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
//               ${active === item.id
//                 ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
//                 : "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
//               }`}
//           >
//             {item.icon}
//             <span className="ml-3">{item.label}</span>
//           </button>
//         ))}
//       </nav>
      
//       {/* Contact Agent - Important Customer Feature */}
//       <div className="px-4 pb-4 border-t border-gray-700">
//         <button className="flex items-center justify-center w-full px-4 py-3 rounded-xl text-sm font-bold bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30">
//           <UserCircle size={18} />
//           <span className="ml-3">Contact My Agent</span>
//         </button>
//       </div>

//       {/* Logout */}
//       <div className="px-4 py-6 border-t border-gray-700 mt-auto">
//         <button className="flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-gray-800">
//           <LogOut size={18} />
//           <span className="ml-3">Sign Out</span>
//         </button>
//       </div>
//     </aside>
//   );
// };

// // --- Main Dashboard ---
// const CustomerDashboard = () => {
//   const [active, setActive] = useState("dashboard");
//   const [filterType, setFilterType] = useState("All Types");
//   const [filterStatus, setFilterStatus] = useState("All Status");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // New state for mobile sidebar
  
//   // Find next scheduled viewing for the new card
//   const nextViewing = mockProperties.find(p => p.status === 'Viewing Scheduled');

//   const filteredProperties = mockProperties
//     .filter((p) => filterType === "All Types" || p.type === filterType)
//     .filter((p) => filterStatus === "All Status" || p.status === filterStatus)
//     .filter((p) =>
//       p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.location.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//   // Enhanced StatCard Component
//   const StatCard = ({ icon, label, value, color }) => (
//     <div className="relative bg-white rounded-xl p-6 shadow-xl overflow-hidden border-t-4 border-b-2" style={{ borderColor: color }}>
//       {/* Background swirl element for innovation */}
//       <div className={`absolute top-0 right-0 w-24 h-24 opacity-10`} style={{ backgroundColor: color, borderRadius: '0 0 0 100%' }}></div>
      
//       <div className="flex items-center justify-between mb-4">
//         <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">{label}</p>
//         {React.cloneElement(icon, { size: 24, className: `text-gray-400` })}
//       </div>
//       <p className="text-3xl font-extrabold text-gray-900">{value}</p>
      
//       {/* Simple trend indicator */}
//       {label.includes("Gain") && (
//         <span className="mt-2 inline-flex items-center text-sm font-medium text-green-600">
//             <TrendingUp size={16} className="mr-1" />
//             {value.includes('↑') ? value.substring(2) : value}
//         </span>
//       )}
//     </div>
//   );

//   // Enhanced Property Card Component
//   const PropertyCard = ({ property }) => (
//     <div className="flex flex-col sm:flex-row bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:scale-[1.01]">
//       <div className="w-full sm:w-1/3 h-40 sm:h-auto overflow-hidden">
//         <img
//           src={property.image}
//           alt={property.title}
//           className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//           onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x150/E5E7EB/4B5563?text=N/A"; }}
//         />
//       </div>

//       <div className="p-4 sm:p-6 flex flex-col justify-between w-full">
//         <div>
//             <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">{property.title}</h3>
//             <div className="flex justify-between items-center mb-3">
//                 <p className="text-sm text-gray-500 flex items-center">
//                     <MapPin size={16} className="mr-1 text-blue-500" /> {property.location}
//                 </p>
//                 <span className="text-xs font-medium text-gray-600 px-2 py-0.5 bg-gray-100 rounded-full">{property.type}</span>
//             </div>
//         </div>
        
//         <div className="flex justify-between items-end pt-3 border-t border-gray-50">
//             <div className="flex flex-col">
//                 <p className="text-xs text-gray-400 uppercase font-semibold">Listing Price</p>
//                 <p className="text-2xl font-extrabold text-teal-600">{property.price}</p>
//             </div>
            
//             <div className="text-right space-y-1">
//                 <span
//                 className={`px-3 py-1 text-xs font-semibold rounded-full ${
//                     property.status === "Owned" ? "bg-green-100 text-green-700" :
//                     property.status === "Viewing Scheduled" ? "bg-yellow-100 text-yellow-700" :
//                     property.status === "In Transaction" ? "bg-red-100 text-red-700" :
//                     "bg-blue-100 text-blue-700"
//                 }`}
//                 >
//                 {property.status}
//                 </span>
//                 <p className="text-xs text-gray-400 flex items-center justify-end">
//                     <Calendar size={12} className="mr-1" /> Since {property.date}
//                 </p>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
  
//   // Custom Card for Next Viewing (Important for user)
//   const NextViewingCard = ({ property }) => (
//     <div className="relative bg-white rounded-xl p-6 shadow-xl overflow-hidden border-l-4 border-yellow-500">
//         <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
//             <Calendar size={20} className="mr-2 text-yellow-500"/> Next Scheduled Viewing
//         </h3>
//         {property ? (
//             <div className="space-y-2">
//                 <p className="text-lg font-semibold text-gray-800 truncate">{property.title}</p>
//                 <p className="text-sm text-gray-600 flex items-center">
//                     <MapPin size={16} className="mr-2 text-gray-400" /> {property.location}
//                 </p>
//                 <p className="text-sm text-gray-600 flex items-center">
//                     <Key size={16} className="mr-2 text-gray-400" /> Date: <span className="font-medium ml-1 text-gray-700">{property.date}</span>
//                 </p>
//                 <button className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-semibold underline">View Appointment Details</button>
//             </div>
//         ) : (
//             <div className="p-4 bg-gray-50 rounded-lg text-gray-600">
//                 <p className="text-md font-medium">No viewings currently scheduled.</p>
//                 <p className="text-sm mt-1">Ready to book one? Check out your saved listings.</p>
//             </div>
//         )}
//     </div>
//   );


//   return (
//     <div className="relative min-h-screen">
//       {/* Sidebar - Fixed position */}
//       {/* Overlay for mobile when sidebar is open */}
//       {isMobileSidebarOpen && (
//         <div 
//             className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//             onClick={() => setIsMobileSidebarOpen(false)}
//         ></div>
//       )}

//       <Sidebar 
//         active={active} 
//         setActive={setActive} 
//         user={mockUserData} 
//         isMobileSidebarOpen={isMobileSidebarOpen}
//         setIsMobileSidebarOpen={setIsMobileSidebarOpen}
//       />
      
//       {/* Main Content Area - Responsive Margin */}
//       <main className="ml-0 md:ml-64 p-4 md:p-8 bg-gray-50 min-h-screen w-auto transition-all duration-300">
        
//         {/* Mobile Header and Menu Toggle */}
//         <div className="flex items-center justify-between md:hidden mb-6">
//             <h1 className="text-2xl font-bold text-gray-900">Welcome!</h1>
//             <button 
//                 className="p-2 rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-700"
//                 onClick={() => setIsMobileSidebarOpen(true)}
//             >
//                 <Menu size={24} />
//             </button>
//         </div>


//         {/* Header (Desktop view) */}
//         <header className="mb-8 hidden md:block">
//           <h1 className="text-3xl font-bold text-gray-900">Hello, {mockUserData.name}!</h1>
//           <p className="text-gray-500 mt-1">Manage your portfolio and track your investment goals.</p>
//         </header>

//         {/* --- 1. Portfolio Snapshot --- */}
//         <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
//             <BarChart2 size={20} className="mr-2 text-blue-600"/> Investment Overview
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
//           <StatCard
//             icon={<DollarSign />}
//             label="Total Portfolio Value"
//             value={mockUserData.totalPortfolioValue}
//             color="#2563EB" // Blue
//           />
//           <StatCard
//             icon={<TrendingUp />}
//             label="Net Gain Since Last Year"
//             value={mockUserData.netGainSinceLastYear}
//             color="#059669" // Green
//           />
//           <StatCard
//             icon={<Home />}
//             label="Total Properties Owned"
//             value={mockUserData.totalProperties}
//             color="#9333EA" // Purple
//           />
//         </div>
        
//         {/* --- 2. Upcoming Activities / Important User Info --- */}
//         <div className="mb-12">
//             <NextViewingCard property={nextViewing} />
//         </div>


//         {/* --- 3. Quick Actions --- */}
//         <h2 className="text-xl font-semibold text-gray-800 mb-4">Immediate Actions</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
//           {actionButtons.map((btn, i) => (
//             <button
//               key={i}
//               className={`flex items-center justify-center p-4 rounded-xl text-white font-bold text-lg 
//                 shadow-md transition-all duration-300 ${btn.color} ${btn.hover} transform hover:scale-[1.02]`}
//             >
//               {btn.icon}
//               <span className="ml-3">{btn.label}</span>
//             </button>
//           ))}
//         </div>

//         {/* --- 4. Interactive Property List --- */}
//         <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
//             <Heart size={20} className="mr-2 text-teal-600"/> Property & Saved Listings
//         </h2>
        
//         {/* Filter & Search Bar */}
//         <div className="bg-white rounded-xl shadow-lg mb-8 p-4 border border-gray-100">
//             <div className="flex flex-col md:flex-row gap-4 items-center">
//                 {/* Search Input */}
//                 <div className="relative w-full md:w-1/3">
//                   <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder="Search title, location..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>

//                 {/* Type Filter */}
//                 <div className="relative w-full md:w-1/3">
//                   <select
//                     value={filterType}
//                     onChange={(e) => setFilterType(e.target.value)}
//                     className="appearance-none w-full px-4 py-2 border border-gray-300 rounded-lg bg-white pr-8 focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     {propertyTypes.map((type) => (
//                       <option key={type} value={type}>Property Type: {type}</option>
//                     ))}
//                   </select>
//                   <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" />
//                 </div>

//                 {/* Status Filter */}
//                 <div className="relative w-full md:w-1/3">
//                   <select
//                     value={filterStatus}
//                     onChange={(e) => setFilterStatus(e.target.value)}
//                     className="appearance-none w-full px-4 py-2 border border-gray-300 rounded-lg bg-white pr-8 focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     {propertyStatus.map((status) => (
//                       <option key={status} value={status}>Status: {status}</option>
//                     ))}
//                   </select>
//                   <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" />
//                 </div>
//             </div>
//         </div>

//         {/* Property List (Cards) */}
//         <div className="grid gap-6">
//           {filteredProperties.length > 0 ? (
//             filteredProperties.map((p) => <PropertyCard key={p.id} property={p} />)
//           ) : (
//             <div className="p-10 text-center bg-white rounded-xl shadow-md text-gray-500">
//                 <p className="font-semibold text-lg">No listings match your selection.</p>
//                 <p className="text-sm">Try broadening your search or filter settings.</p>
//             </div>
//           )}
//         </div>
        
//         {/* Footer to confirm scrollability */}
//         <div className="text-center text-gray-400 text-xs py-4 mt-12 border-t border-gray-200">
//             This is the end of the dashboard content, visible due to correct scroll handling. © {new Date().getFullYear()} Spaceswala Realty.
//         </div>
//       </main>
//     </div>
//   );
// };

// export default CustomerDashboard;










// CustomerDashboard.jsx

import React, { useState } from "react";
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

