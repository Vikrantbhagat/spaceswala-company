import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { GoogleOAuthProvider } from "@react-oauth/google";

// ✅ Import metadata config
import metadata from "./metadata";

// Common Components
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";

// Core Pages
import HomePage from "./components/Homesection/HomePage";
import Contactus from "./components/Contactus";
import Properties from "./components/properties/Properties";
import PropertyDetails from "./components/properties/PropertyDetails";
import Buyresidential from "./components/properties/buyresidential/Buyresidential";
import AboutUs from "./components/Aboutus";
import PayRent from "./components/Payrent";
import Servicess from "./components/servicess/Services";
import Blog from "./components/Blogs/Blog";
import BlogDetails from "./components/Blogs/BlogDetails";
import NotFound from "./components/NotFound";

// Authentication
import Login from "./components/Login/Login";
import Register from "./components/Login/Register";

// Dashboards
import CustomerDashboard from "./views/customerpanel/CustomerDashboard";
import BrokerPanel from "./views/brokerpanel/BrokerPanel";

// Packages
import Developer from "./components/packages/developer/Developer";
import BrokerPage from "./components/packages/broker/Broker";
import OwnerPage from "./components/packages/owner/Owner";
import PremiumPlans from "./components/packages/primium/Primiumplans";
import Pricing from "./components/packages/pricingplans/Pricing";
import HouseKeeping from "./components/housekeeping/HouseKeeping";
import HouseKeepingDetails from "./components/housekeeping/HouseKeepingDetails";

// About Us subpages
import CompanyOverview from "./components/allaboutus/CompanyOverview";
import Sustainability from "./components/allaboutus/Sustainability";
import CorporateGovernance from "./components/allaboutus/CorporateGovernance";

// Explore Properties
import FeaturedProperties from "./components/exploreproperties/featured/FeaturedProperties";
import LuxuryProperties from "./components/exploreproperties/luxury/LuxuryProperties";
import PGColiving from "./components/exploreproperties/pgcoliving/PGColiving";
import SellProperties from "./components/exploreproperties/sellproperties/SellProperties";
import RentProperties from "./components/exploreproperties/rentproperties/RentProperties";
import AffordableHousing from "./components/exploreproperties/affordablehousing/AffordableHousing";
import AffordableDetail from "./components/exploreproperties/affordablehousing/HousingDetails";
import BuyCommercial from "./components/exploreproperties/buycommercial/BuyCommercial";
import CommercialDetails from "./components/exploreproperties/buycommercial/CommercialDetails";
import Projects from "./components/exploreproperties/newproject/Projects";
import ProjectDetails from "./components/exploreproperties/newproject/ProjectDetails";
import InteriorDesign from "./components/interierdesign/InteriorDesign";
import ViewDetailsBuyResidential from "./components/properties/buyresidential/ViewDetailsBuyResidential";
import PrivacyPolicy from "./components/company/privacy-policy/PrivacyPolicy";
import TermsAndConditions from "./components/company/terms-conditions/TermsConditions";

// ✅ Protected Route Component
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

// ✅ ScrollToTop
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), [pathname]);
  return null;
};

function App() {
  const location = useLocation();

  const NO_NAV_FOOTER_PATHS = ["/brokerpanel", "/customerdashboard", "/adminpanel"];
  const shouldHideNavAndFooter = NO_NAV_FOOTER_PATHS.some((path) =>
    location.pathname.startsWith(path)
  );

  // ✅ Map route to metadata key
  const path = location.pathname.replace("/", "") || "home";
  const seo = metadata[path] || metadata["home"];

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <HelmetProvider>
        <div className="font-sans">
          {/* ✅ SEO Meta Tags */}
          <Helmet>
            {/* Basic SEO */}
            <title>{seo.title}</title>
            <meta name="description" content={seo.description} />

            {/* ✅ Open Graph / Facebook / LinkedIn */}
            <meta property="og:title" content={seo.title} />
            <meta property="og:description" content={seo.description} />
            <meta property="og:image" content={seo.image} />
            <meta property="og:url" content={seo.url} />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Spaceswala" />

            {/* ✅ Twitter Cards */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={seo.title} />
            <meta name="twitter:description" content={seo.description} />
            <meta name="twitter:image" content={seo.image} />

            {/* ✅ Fallback meta tags */}
            <link rel="canonical" href={seo.url} />
          </Helmet>

          <ScrollToTop />
          {!shouldHideNavAndFooter && <Navbar />}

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
            <Route path="/developer" element={<Developer />} />
            <Route path="/broker" element={<BrokerPage />} />
            <Route path="/owner" element={<OwnerPage />} />
            <Route path="/primium" element={<PremiumPlans />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/housekeeping" element={<HouseKeeping />} />
            <Route path="/housekeeping/:id" element={<HouseKeepingDetails />} />
            <Route path="/buyresidential" element={<Buyresidential />} />
            <Route path="/buyresidential/:id" element={<ViewDetailsBuyResidential />} />
            <Route path="/pricing" element={<Pricing />} />

            {/* All About Us */}
            <Route path="/companyoverview" element={<CompanyOverview />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/corporategovernance" element={<CorporateGovernance />} />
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
            <Route path="/featuredproperties" element={<FeaturedProperties />} />
            <Route path="/luxuryproperties" element={<LuxuryProperties />} />
            <Route path="/pgcoliving" element={<PGColiving />} />
            <Route path="/sellproperties" element={<SellProperties />} />
            <Route path="/rentproperties" element={<RentProperties />} />
            <Route path="/affordable" element={<AffordableHousing />} />
            <Route path="/affordable/:id" element={<AffordableDetail />} />
            <Route path="/commercial" element={<BuyCommercial />} />
            <Route path="/commercial/:id" element={<CommercialDetails />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />


            {/* services for housekeeping / interir design */}
            <Route path="/housekeeping" element={<HouseKeeping />} />
            <Route path="/housekeeping/:id" element={<HouseKeepingDetails />} />
            <Route path="/interiordesign" element={<InteriorDesign />} />

            {/* Privacy policy */}

            <Route path="/privacypolicy" element={<PrivacyPolicy />} />

            {/* Term & Conditions */}
            <Route path="/termsconditions" element={<TermsAndConditions />} />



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
