import React from "react";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";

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



function App() {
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

        {/* 🧱 App Routes */}
        <Routes>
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
      </div>
    </HelmetProvider>
  );
}

export default App;
