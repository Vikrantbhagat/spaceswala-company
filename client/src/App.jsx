import React from "react";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";

import Navbar from "./common/Navbar";
import Footer from "./common/Footer";

import Contactus from "./components/Contactus";
import Properties from "./components/properties/Properties";
import PropertyDetails from "./components/properties/PropertyDetails";
import AboutUs from "./components/Aboutus";
import PayRent from "./components/Payrent";
import Servicess from "./components/servicess/Services";
import Login from "./components/Login/Login";
import Blog from "./components/Blogs/Blog";
import Register from "./components/Login/Register";
import BlogDetails from "./components/Blogs/BlogDetails";
import NotFound from "./components/NotFound";
import HomeFeature from "./components/Homesection/HomeFeature";
import Homesidebar from "./components/Homesection/Homesidebar";
import HomePage from "./components/Homesection/HomePage";
import CustomerDashboard from "./views/customerpanel/CustomerDashboard";
import EnquiryForm from "./components/enquiryform/EnquiryForm";
import Developer from "./components/packeges/Developer";
import { FcBrokenLink } from "react-icons/fc";
import DeveloperPage from "./components/packeges/Broker";
import BrokerPage from "./components/packeges/Broker";
import OwnerPage from "./components/packeges/Owener";

// ✅ Import your favicon / OG image locally
import faviconImg from "./assets/home/spaceswalalogo.png"; // adjust path based on your project structure



function App() {
  // Default meta
  const defaultMeta = {
    title: "SpaceswalaS | Real Estate Platform",
    description:
      "SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!",
    url: "http://usystem.solutions", // replace with your actual website
    image: faviconImg, // using imported image
  };

  return (
    <HelmetProvider>
      <div>
        <Helmet>
          {/* Favicon */}
          <link rel="icon" type="image/png" href={defaultMeta.image} />

          {/* Basic Meta */}
          <title>{defaultMeta.title}</title>
          <meta name="description" content={defaultMeta.description} />
          <meta
            name="keywords"
            content="real estate, buy, sell, rent, lease, properties, broker"
          />
          <meta name="author" content="SpaceswalaS Team" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          {/* Open Graph / Facebook */}
          <meta property="og:title" content={defaultMeta.title} />
          <meta property="og:description" content={defaultMeta.description} />
          <meta property="og:image" content={defaultMeta.image} />
          <meta property="og:url" content={defaultMeta.url} />
          <meta property="og:type" content="website" />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={defaultMeta.title} />
          <meta name="twitter:description" content={defaultMeta.description} />
          <meta name="twitter:image" content={defaultMeta.image} />
        </Helmet>

        <Navbar />

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/payrent" element={<PayRent />} />
          <Route path="/services" element={<Servicess />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:title" element={<BlogDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/Homefeature" element={<HomeFeature />} />
          <Route path="/homesidebar" element={<Homesidebar />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/customerdashboard" element={<CustomerDashboard />} />
          <Route path="/enquiry" element={<EnquiryForm />} />
           <Route path="/developer" element={<Developer/>} />
           <Route path="/broker" element={<BrokerPage/>} />
           <Route path="/owner" element={<OwnerPage/>} />
        </Routes>

        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
