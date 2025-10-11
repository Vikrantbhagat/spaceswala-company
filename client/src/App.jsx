import React from "react";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async"; // ✅ SEO provider

import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
// import Home from "./components/Home";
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
import HomeFeature from "../../client/src/components/Homesection/HomeFeature";
import Homesidebar from "../src/components/Homesection/Homesidebar";
import HomePage from "./components/Homesection/HomePage";
import CustomerDashboard from "../src/views/Dashboard/customerpanel/CustomerDashboard";
import EnquiryForm from "./components/enquiryform/EnquiryForm";
import Developer from "./components/packeges/Developer";
import { FcBrokenLink } from "react-icons/fc";
import DeveloperPage from "./components/packeges/Broker";
import BrokerPage from "./components/packeges/Broker";
import OwnerPage from "./components/packeges/Owener";



function App() {
  return (
    <HelmetProvider>
      <div>
        {/* ✅ Default SEO Meta */}
        <Helmet>
          <title>SpaceswalaS | Real Estate Platform</title>
          <meta
            name="description"
            content="SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!"
          />
          <meta
            name="keywords"
            content="real estate, buy, sell, rent, lease, properties, broker"
          />
          <meta name="author" content="SpaceswalaS Team" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
        </Helmet>

        <Navbar />

        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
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
