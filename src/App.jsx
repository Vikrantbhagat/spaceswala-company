import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./components/Home";
import Contactus from "./components/Contactus";
import Properties from "./components/Properties";
import AboutUs from "./components/Aboutus";
import PayRent from "./components/Payrent";
import Servicess from "./components/servicess/Services";
import Login from "./components/Login/Login";
import Plots from "./components/properties/Plots"; 

function App() {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/payrent" element={<PayRent />} />
          <Route path="/services" element={<Servicess />} />

          {/* Property Types */}
          <Route path="/properties/plots" element={<Plots />} />
          {/* Later you can add Rowhouses, Apartments, etc. */}
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
