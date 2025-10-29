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

// import CustomerForm from "./components/packages/CustomerForm";
import PremiumPlans from "./components/packages/primium/Primiumplans";

import Buyresidential from "./components/properties/buyresidential/Buyresidential";

import HouseKeeping from "./components/housekeeping/HouseKeeping";



// import PremiumPlans from "./components/packages/primium/Primiumplans";
// import Projects from "./components/properties/project/Projects";
// import ProjectDetail from "./components/properties/project/ProjectDetails";
// import Buyresidential from "./components/properties/buyresidential/Buyresidential";
import Pricing from "./components/packages/pricingplans/Pricing";

// All About Us
import CompanyOverview from "./components/allaboutus/CompanyOverview";
import LeadershipTeam from "./components/allaboutus/LeadershipTeam";
import Sustainability from "./components/allaboutus/Sustainability";
import CorporateGovernance from "./components/allaboutus/CorporateGovernance";
import Luxury from "./components/exploreproperties/luxury/LuxuryProperties";
import FeaturedProperties from "./components/exploreproperties/featured/FeaturedProperties";

// exploreproperties
import FeatureProperties from "./components/exploreproperties/featured/FeaturedProperties";
import LuxuryProperties from "./components/exploreproperties/luxury/LuxuryProperties";
import PGColiving from "./components/exploreproperties/pgcoliving/PGColiving";
import SellProperties from "./components/exploreproperties/sellproperties/SellProperties";
import HouseKeepingDetails from "./components/housekeeping/HouseKeepingDetails";
import RentProperties from "./components/exploreproperties/rentproperties/RentProperties";
// import BuyCommercial from "./components/exploreproperties/buycommercial/BuyCommercial";
// import CommercialDetails from "./components/exploreproperties/buycommercial/CommercialDetail";
// import AffordableHousing from "./components/exploreproperties/affordablehousing/AffordableHousing";
// import Projects from "./components/exploreproperties/newproject/Projects";
// import ProjectDetail from "./components/exploreproperties/newproject/ProjectDetails";

// ✅ Protected Route Component.
const ProtectedRoute = ({ role, children }) => {
  const token = sessionStorage.getItem("token");
  const userRole = sessionStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;

  if (role && userRole !== role) {
    if (userRole === "broker") return <Navigate to="/brokerpanel" replace />;
    if (userRole === "customer") return <Navigate to="/customerdashboard" replace />;
    if (userRole === "admin") return <Navigate to="/adminpanel" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const location = useLocation();

  // Hide Navbar & Footer on specific dashboard paths
  const NO_NAV_FOOTER_PATHS = ["/brokerpanel", "/customerdashboard", "/adminpanel"];
  const shouldHideNavAndFooter = NO_NAV_FOOTER_PATHS.some((path) =>
    location.pathname.startsWith(path)
  );

  // ✅ Base Meta Info (You can modify this)
  const baseUrl = import.meta.env.VITE_BASE_URL || window.location.origin;
  const defaultMeta = {
    title: "SpaceswalaS | Real Estate Platform",
    description:
      "SpaceswalaS is your trusted real estate platform to buy, sell, rent, or lease properties with ease. Explore verified listings today!",
    url: baseUrl,
    image: `${baseUrl}/thumbnail.png`, // ✅ Must exist in /public/
    favicon: `${baseUrl}/favicon.ico`, // ✅ Must exist in /public/
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <HelmetProvider>
        <div className="font-sans">
          {/* ✅ Global SEO + Favicon + Social Meta */}
          <Helmet>
            <title>{defaultMeta.title}</title>
            <meta name="description" content={defaultMeta.description} />
            <meta name="keywords" content="real estate, buy, sell, rent, lease, properties, broker, developer, owner" />
            <meta name="author" content="SpaceswalaS Team" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link rel="icon" type="image/png" href={defaultMeta.image} />
            {/* Standard Meta */}
            <title>{defaultMeta.title}</title>
            <meta name="description" content={defaultMeta.description} />
            <meta
              name="keywords"
              content="real estate, buy, sell, rent, lease, properties, broker, developer, owner, homes, apartments"
            />
            <meta name="author" content="SpaceswalaS Team" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />

            {/* ✅ Favicon and App Icons */}
            <link rel="icon" type="image/x-icon" href={defaultMeta.favicon} />
            <link rel="apple-touch-icon" href={defaultMeta.image} />
            <meta name="theme-color" content="#ffffff" />

            {/* ✅ Open Graph (Facebook, WhatsApp, LinkedIn) */}
            <meta property="og:title" content={defaultMeta.title} />
            <meta property="og:description" content={defaultMeta.description} />
            <meta property="og:image" content={defaultMeta.image} />
            <meta property="og:url" content={defaultMeta.url} />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="SpaceswalaS" />
            <meta property="og:locale" content="en_US" />

            {/* ✅ Twitter / X Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={defaultMeta.title} />
            <meta name="twitter:description" content={defaultMeta.description} />
            <meta name="twitter:image" content={defaultMeta.image} />
            <meta name="twitter:site" content="@spaceswalas" />
          </Helmet>

          {/* ✅ Navbar and Footer Conditional Rendering */}
          {!shouldHideNavAndFooter && <Navbar />}

          {/* ✅ Application Routes */}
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
            {/* <Route path="/customer" element={<CustomerForm />} /> */}
            {/* <Route path="/project" element={<projects />} /> */}

            <Route path="/housekeeping" element={<HouseKeeping />} />
            <Route path="/housekeeping/:id" element={<HouseKeepingDetails/>} />
{/* 
           <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} /> */}
            {/* <Route path="/buyresidential" element={<Buyresidential />} /> */}

          
            
{/*         
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} /> */}
            <Route path="/buyresidential" element={<Buyresidential />} />
                <Route path="/luxury" element={<Luxury/>} />
                  <Route path="/featuredproperties" element={<FeaturedProperties/>} />
                
           
            <Route path="/pricing" element={<Pricing />} />

            {/* All About Us */}
            <Route path="/companyoverview" element={<CompanyOverview />} />
            <Route path="/leadershipteam" element={<LeadershipTeam />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/corporategovernance" element={<CorporateGovernance />} />


            {/* Protected Routes */}
            <Route
              path="/brokerpanel/*"
              element={
                <ProtectedRoute role="broker">
                  <BrokerPanel />
                </ProtectedRoute>
              }
            />

            {/*exploreproperties*/}
            <Route path="/featuredproperties" element={<FeaturedProperties/>} />
            <Route path="/luxuryproperties" element={<LuxuryProperties/>} />
            <Route path="/pgcoliving" element={<PGColiving/>} />
            <Route path="/sellproperties" element={<SellProperties/>} />
            <Route path="/rentproperties" element={<RentProperties/>} />
             {/* <Route path="/affordable" element={<AffordableHousing />} />
            <Route path="/affordable/:id" element={<HouseKeepingDetails />} />
            <Route path="/buycommercial" element={<BuyCommercial />} />
            <Route path="/commercial/:id" element={<CommercialDetails />} />
 */}

            <Route
              path="/customerdashboard"
              element={
                <ProtectedRoute role="customer">
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          {!shouldHideNavAndFooter && <Footer />}
        </div>
      </HelmetProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
