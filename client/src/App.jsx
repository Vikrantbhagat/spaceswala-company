import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./components/Home";
import Contactus from "./components/Contactus";
import Properties from "./components/properties/Properties";
import PropertyDetails from "./components/properties/PropertyDetails";
import AboutUs from "./components/Aboutus";
import PayRent from "./components/Payrent";
import Servicess from "./components/servicess/Services";
import Login from "./components/Login/Login";
<<<<<<< HEAD
import Blog from "./components/Blogs/Blog";

=======
// import Plots from "./components/properties/Plots"; 
>>>>>>> b05418c1f077f0318fb65ae9985c42d6c66317c0

function App() {
  return (
    <div>
     
        <Navbar />
        <Router>
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
         <Route path="/aboutus" element={<AboutUs/>} />
          <Route path="/payrent" element={<PayRent/>} />
        <Route path="/services" element={<Servicess />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
      <Footer />
    </Router>
    {/* <div>
      <Login />
    </div> */}
    </div>
  );
}

export default App;
