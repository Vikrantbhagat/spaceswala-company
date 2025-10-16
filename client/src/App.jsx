// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Routes, Route, Navigate, useLocation } from "react-router-dom"; // <-- Import useLocation
import { HelmetProvider, Helmet } from "react-helmet-async";

// Common Components
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";

// Core Pages
import HomePage from "./components/Homesection/HomePage";
// ... (All other imports remain the same)
import Contactus from "./components/Contactus";
import Properties from "./components/properties/Properties";
import PropertyDetails from "./components/properties/PropertyDetails";
import AboutUs from "./components/Aboutus";
import PayRent from "./components/Payrent";
import Servicess from "./components/servicess/Services";
import Blog from "./components/Blogs/Blog";
import BlogDetails from "./components/Blogs/BlogDetails";
import NotFound from "./components/NotFound";

// Authentication
import Login from "./components/Login/Login";
import Register from "./components/Login/Register";

// Additional Components
import HomeFeature from "./components/Homesection/HomeFeature";
import Homesidebar from "./components/Homesection/Homesidebar";
import CustomerDashboard from "./views/Dashboard/customerpanel/CustomerDashboard";
import EnquiryForm from "./components/enquiryform/EnquiryForm";

// Packages (Developers, Brokers, Owners, Customers)
// ✅ Corrected Imports
import Developer from "./components/packages/Developer";
import BrokerPage from "./components/packages/Broker";
import OwnerPage from "./components/packages/owner/Owner";
import CustomerForm from "./components/packages/CustomerForm";
import Register from "./components/Login/Register";
import BlogDetails from "./components/Blogs/BlogDetails";
import NotFound from "./components/NotFound";
import HomeFeature from "./components/Homesection/HomeFeature";
import Homesidebar from "./components/Homesection/Homesidebar";
import HomePage from "./components/Homesection/HomePage";
import CustomerDashboard from "./views/customerpanel/CustomerDashboard";
import EnquiryForm from "./components/enquiryform/EnquiryForm";
import BrokerPanel from "./views/brokerpanel/BrokerPanel";
// Assuming you have an AdminPanel component:
// import AdminPanel from "./views/adminpanel/AdminPanel"; // <-- Added placeholder for AdminPanel
import Developer from "./components/packeges/Developer";
import { FcBrokenLink } from "react-icons/fc";
import DeveloperPage from "./components/packeges/Broker";
import BrokerPage from "./components/packeges/Broker";
import OwnerPage from "./components/packeges/Owener";

// ✅ Import your favicon / OG image locally
import faviconImg from "./assets/home/spaceswalalogo.png";

// 🔹 Protected Route Component (No change needed here)
const ProtectedRoute = ({ role, children }) => {
  const token = sessionStorage.getItem("token");
  const userRole = sessionStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && userRole !== role) {
    // Redirect to their dashboard if trying to access wrong route
    if (userRole === "broker") return <Navigate to="/brokerpanel" replace />;
    if (userRole === "customer") return <Navigate to="/customerdashboard" replace />;
    if (userRole === "admin") return <Navigate to="/adminpanel" replace />; // <-- Check admin panel route
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  // 1. Get the current location object
  const location = useLocation(); 

  // 2. Define which paths should hide the Navbar/Footer (Dashboard/Panel routes)
  const NO_NAV_FOOTER_PATHS = [
    "/brokerpanel", 
    "/customerdashboard", 
    "/adminpanel",
  ];

  // 3. Check if the current path starts with any of the restricted paths
  const shouldHideNavAndFooter = NO_NAV_FOOTER_PATHS.some(path => 
    location.pathname.startsWith(path)
  );

  // Default meta
  const defaultMeta = {
    title: "SpaceswalaS | Real Estate Platform",
    // ... (rest of defaultMeta)
    description:
      "SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!",
    url: "http://usystem.solutions",
    image: faviconImg,
  };

  return (
    <HelmetProvider>
      <div className="font-sans">
        {/* ✅ Default SEO Meta */}
        <Helmet>
          <title>SpaceswalaS | Real Estate Platform</title>
          <meta
            name="description"
            content="SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!"
          />
          <meta
            name="keywords"
            content="real estate, buy, sell, rent, lease, properties, broker, developer, owner"
          />
          <meta name="author" content="SpaceswalaS Team" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </Helmet>

        {/* 🧭 Navbar */}
        <Navbar />
      <div>
        <Helmet>
          <link rel="icon" type="image/png" href={defaultMeta.image} />
          {/* ... (rest of Helmet content) */}
          <title>{defaultMeta.title}</title>
          <meta name="description" content={defaultMeta.description} />
          <meta name="keywords" content="real estate, buy, sell, rent, lease, properties, broker" />
          <meta name="author" content="SpaceswalaS Team" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta property="og:title" content={defaultMeta.title} />
          <meta property="og:description" content={defaultMeta.description} />
          <meta property="og:image" content={defaultMeta.image} />
          <meta property="og:url" content={defaultMeta.url} />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={defaultMeta.title} />
          <meta name="twitter:description" content={defaultMeta.description} />
          <meta name="twitter:image" content={defaultMeta.image} />
        </Helmet>

        {/* 4. Conditionally render Navbar */}
        {!shouldHideNavAndFooter && <Navbar />}

        {/* 🧱 App Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Public Routes (No Change) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/payrent" element={<PayRent />} />
          <Route path="/services" element={<Servicess />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:title" element={<BlogDetails />} />

          {/* 🏡 Home Section Pages */}
          <Route path="/homefeature" element={<HomeFeature />} />
          <Route path="/homesidebar" element={<Homesidebar />} />

          {/* 👥 Dashboards & Forms */}
          <Route path="/customerdashboard" element={<CustomerDashboard />} />
          <Route path="/enquiry" element={<EnquiryForm />} />

          {/* 🧾 Packages */}
          <Route path="/developer" element={<Developer />} />
          <Route path="/broker" element={<BrokerPage />} />
          <Route path="/owner" element={<OwnerPage />} />  {/* ✅ updated route */}
          <Route path="/custemor" element={<CustomerForm/>} />

          {/* 🚫 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* 🦶 Footer */}
        <Footer />
          <Route path="/Homefeature" element={<HomeFeature />} />
          <Route path="/homesidebar" element={<Homesidebar />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/enquiry" element={<EnquiryForm />} />

          {/* Protected Routes (Ensure paths are correct) */}
          <Route
            path="/brokerpanel/*" // Using /* to match sub-routes (e.g., /brokerpanel/listings)
            element={
              <ProtectedRoute role="broker">
                <BrokerPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customerdashboard"
            element={
              <ProtectedRoute role="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          {/* 5. Added Admin Panel Route for completeness */}
          {/* <Route
            path="/adminpanel/*"
            element={
              <ProtectedRoute role="admin">
                <AdminPanel />
              </ProtectedRoute>
            }
          /> */}

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
           <Route path="/developer" element={<Developer/>} />
           <Route path="/broker" element={<BrokerPage/>} />
           <Route path="/owner" element={<OwnerPage/>} />
        </Routes>

        {/* 6. Conditionally render Footer */}
        {!shouldHideNavAndFooter && <Footer />}
      </div>
    </HelmetProvider>
  );
}

export default App;