import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { GoogleOAuthProvider } from "@react-oauth/google";

// Common Components
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";

// Core Pages
import HomePage from "./components/Homesection/HomePage";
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

// Dashboards & Forms
import CustomerDashboard from "./views/customerpanel/CustomerDashboard";
import EnquiryForm from "./components/enquiryform/EnquiryForm";
import BrokerPanel from "./views/brokerpanel/BrokerPanel";

// Packages
import Developer from "./components/packages/developer/Developer";
import BrokerPage from "./components/packages/broker/Broker";
import OwnerPage from "./components/packages/owner/Owner";
import CustomerForm from "./components/packages/CustomerForm";
import PremiumPlans from "./components/packages/primium/Primiumplans";
import Projects from "./components/properties/project/Projects";
import ProjectDetail from "./components/properties/project/ProjectDetails";

import Buyresidential from "./components/properties/buyresidential/Buyresidential";

// Protected Route
const ProtectedRoute = ({ role, children }) => {
  const token = sessionStorage.getItem("token");
  const userRole = sessionStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;

  if (role && userRole !== role) {
    if (userRole === "broker") return <Navigate to="/brokerpanel" replace />;
    if (userRole === "customer")
      return <Navigate to="/customerdashboard" replace />;
    if (userRole === "admin") return <Navigate to="/adminpanel" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const location = useLocation();

  const NO_NAV_FOOTER_PATHS = [
    "/brokerpanel",
    "/customerdashboard",
    "/adminpanel",
  ];
  const shouldHideNavAndFooter = NO_NAV_FOOTER_PATHS.some((path) =>
    location.pathname.startsWith(path)
  );

  // Use the ngrok URL from environment variables
  const baseUrl = import.meta.env.VITE_BASE_URL || window.location.origin;

  const defaultMeta = {
    title: "SpaceswalaS | Real Estate Platform",
    description:
      "SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!",
    url: baseUrl,
    image: `${baseUrl}/logo.png`,
    favicon: `${baseUrl}/favicon.ico`,
  };

  return (
    <HelmetProvider>
      <div className="font-sans">
        <Helmet>
          <title>{defaultMeta.title}</title>
          <meta name="description" content={defaultMeta.description} />
          <meta name="keywords" content="real estate, buy, sell, rent, lease, properties, broker, developer, owner" />
          <meta name="author" content="SpaceswalaS Team" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link rel="icon" type="image/png" href={defaultMeta.image} />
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

        {!shouldHideNavAndFooter && <Navbar />}

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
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
          <Route path="/homefeature" element={<HomeFeature />} />
          <Route path="/homesidebar" element={<Homesidebar />} />
          <Route path="/enquiry" element={<EnquiryForm />} />

          {/* Packages */}
          <Route path="/developer" element={<Developer />} />
          <Route path="/broker" element={<BrokerPage />} />
          <Route path="/owner" element={<OwnerPage />} />
          <Route path="/primium" element={<PremiumPlans />} />
          {/* <Route path="/customer" element={<CustomerForm />} /> */}

           <Route path="/projects" element={<Projects/>} />
           <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/buyresidential" element={<Buyresidential />} />

          {/* Protected Routes */}
          <Route
            path="/brokerpanel/*"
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

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {!shouldHideNavAndFooter && <Footer />}
      </div>
    </HelmetProvider>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <HelmetProvider>
        <div className="font-sans">
          <Helmet>
            {/* Basic Meta Tags */}
            <title>{defaultMeta.title}</title>
            <meta name="description" content={defaultMeta.description} />
            <meta
              name="keywords"
              content="real estate, buy, sell, rent, lease, properties, broker, developer, owner"
            />
            <meta name="author" content="SpaceswalaS Team" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />

            {/* Favicon Links */}
            <link rel="icon" type="image/x-icon" href={defaultMeta.favicon} />
            <link rel="shortcut icon" href={defaultMeta.favicon} />
            <link
              rel="icon"
              type="image/png"
              sizes="32x32"
              href={`${baseUrl}/favicon-32x32.png`}
            />
            <link
              rel="icon"
              type="image/png"
              sizes="16x16"
              href={`${baseUrl}/favicon-16x16.png`}
            />
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href={`${baseUrl}/favicon-32x32.png`}
            />

            {/* Open Graph Meta Tags - Essential for Social Media */}
            <meta property="og:title" content={defaultMeta.title} />
            <meta property="og:description" content={defaultMeta.description} />
            <meta property="og:image" content={defaultMeta.image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:type" content="image/png" />
            <meta
              property="og:image:alt"
              content="SpaceswalaS - Real Estate Platform"
            />
            <meta property="og:url" content={defaultMeta.url} />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="SpaceswalaS" />
            <meta property="og:locale" content="en_US" />

            {/* Twitter Card Meta Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={defaultMeta.title} />
            <meta
              name="twitter:description"
              content={defaultMeta.description}
            />
            <meta name="twitter:image" content={defaultMeta.image} />
            <meta
              name="twitter:image:alt"
              content="SpaceswalaS - Real Estate Platform"
            />
            <meta name="twitter:site" content="@SpaceswalaS" />
            <meta name="twitter:creator" content="@SpaceswalaS" />

            {/* Additional Meta Tags */}
            <meta name="theme-color" content="#2563eb" />
            <meta name="msapplication-TileColor" content="#2563eb" />
            <meta
              name="msapplication-TileImage"
              content={`${baseUrl}/favicon-32x32.png`}
            />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="mobile-web-app-capable" content="yes" />
            <meta
              name="apple-mobile-web-app-status-bar-style"
              content="default"
            />
            <meta name="apple-mobile-web-app-title" content="SpaceswalaS" />

            {/* Canonical URL */}
            <link rel="canonical" href={defaultMeta.url} />
          </Helmet>

          {!shouldHideNavAndFooter && <Navbar />}

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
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
            <Route path="/enquiry" element={<EnquiryForm />} />

            {/* Packages */}
            <Route path="/developer" element={<Developer />} />
            <Route path="/broker" element={<BrokerPage />} />
            <Route path="/owner" element={<OwnerPage />} />
            <Route path="/primium" element={<PremiumPlans />} />
            <Route path="/customer" element={<CustomerForm />} />

            {/* Protected Routes */}
            <Route
              path="/brokerpanel/*"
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

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          {!shouldHideNavAndFooter && <Footer />}
        </div>
      </HelmetProvider>
    </GoogleOAuthProvider>
  );
}

export default App;