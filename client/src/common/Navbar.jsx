// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   // We remove the lucide-react Menu import since we are replacing it
//   Home,
//   Building2,
//   Globe2,
//   UserCircle,
// } from "lucide-react";
// import spaceswalalogo from "../assets/home/spaceswalalogo.png";
// import Sidebar from "./Sidebar";

// // Custom Hamburger Icon Component to match your image
// const HamburgerIcon = ({ size = 28, className = "", isScrolled = false }) => {
//   // When the icon is inside the white circle, the lines must be dark.
//   // We will force the lines to be dark gray/blue for visibility inside the white circle.
//   // NOTE: This logic assumes the circle is always present for the icon.
//   const lineClass = isScrolled ? "bg-gray-700 group-hover:bg-blue-600" : "bg-gray-700 group-hover:bg-blue-600";
//   const transitionClass = "transition-colors duration-300";

//   return (
//     <div
//       className={`flex flex-col items-end justify-center space-y-1 ${className}`}
//       // This style controls the size of the icon lines/spacing inside the circle
//       style={{ width: size * 0.7, height: size * 0.55 }}
//     >
//       {/* Top Line (Full width) */}
//       <span className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}></span>

//       {/* Middle Line (Half width) */}
//       <span className={`w-1/2 h-0.5 rounded ${lineClass} ${transitionClass}`}></span>

//       {/* Bottom Line (Full width) */}
//       <span className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}></span>
//     </div>
//   );
// };

// function Navbar() {
//   const navigate = useNavigate();
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 80);
//     document.addEventListener("scroll", handleScroll);
//     return () => document.removeEventListener("scroll", handleScroll);
//   }, []);

//   const MenuItem = ({ to, icon: Icon, label }) => (
//     <button
//       onClick={() => navigate(to)}
//       className={`relative flex items-center gap-2 px-3 py-1 font-sans font-medium text-base xl:text-lg transition-all duration-300 group ${
//         isScrolled ? "text-gray-900" : "text-white"
//       } hover:text-blue-500`}
//     >
//       <Icon
//         size={18}
//         className={`transition-colors duration-300 ${
//           isScrolled
//             ? "text-gray-700 group-hover:text-blue-600"
//             : "text-white group-hover:text-blue-300"
//         }`}
//       />
//       <span
//         className={`after:content-[''] after:absolute after:left-0 after:-bottom-1
//           after:w-0 after:h-[2px] after:bg-blue-600
//           after:transition-all after:duration-300 group-hover:after:w-full`}
//       >
//         {label}
//       </span>
//     </button>
//   );

//   return (
//     <>
//       <nav
//         className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-sans ${
//           isScrolled
//             ? "bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-xl"
//             : "bg-transparent"
//         }`}
//       >
//         {/* Logo */}
//         <div
//           className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05]"
//           onClick={() => navigate("/")}
//         >
//           <img
//             src={spaceswalalogo}
//             alt="SpacesWala Logo"
//             className="h-20 sm:h-25 cursor-pointer"
//           />
//         </div>

//         {/* Desktop Menu + Enquire Button */}
//         <div
//           className={`hidden lg:flex items-center space-x-8 font-semibold ${
//             isScrolled ? "text-gray-900" : "text-white"
//           }`}
//         >
//           <MenuItem to="/" icon={Home} label="Home" />
//           <MenuItem to="/properties" icon={Building2} label="Properties" />
//           <MenuItem to="/services" icon={Globe2} label="Services" />
//           <MenuItem to="/aboutus" icon={UserCircle} label="About" />

//           {/* Enquire Now Button */}
//           <button
//             onClick={() => navigate("/enquiry")}
//             className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700"
//           >
//             <span className="relative z-10">Enquire Now</span>

//             {/* Thin white animated border */}
//             <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
//           </button>
//         </div>

//         {/* Sidebar Toggle (Custom Menu icon for mobile) */}
//         <div className="flex items-center">
//           <button
//             // Mobile button now includes the white circle style
//             className={`flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg transition-all duration-300 mr-3 lg:hidden group
//                 hover:scale-110 hover:shadow-xl`}
//             onClick={toggleSidebar}
//             title="Open Menu"
//           >
//             {/* The icon itself is now always dark since its container is always white */}
//             <HamburgerIcon size={28} isScrolled={true} />
//           </button>

//           {/* Desktop Sidebar Toggle (hidden on mobile/tablet) */}
//           <button
//             // Desktop button now includes the white circle style
//             className={`hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md transition-all duration-300 group
//                 hover:scale-110 ${
//                   isScrolled ? "hover:shadow-lg" : "hover:shadow-xl"
//                 }`}
//             onClick={toggleSidebar}
//             title="Open Menu"
//           >
//             {/* The icon itself is now always dark since its container is always white */}
//             <HamburgerIcon size={24} isScrolled={true} />
//           </button>
//         </div>
//       </nav>

//       <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

//       {/* Button Animation */}
//       <style jsx>{`
//         @keyframes border-spin {
//           0% {
//             clip-path: inset(0 100% 0 0);
//           }
//           25% {
//             clip-path: inset(0 0 100% 0);
//           }
//           50% {
//             clip-path: inset(100% 0 0 0);
//           }
//           75% {
//             clip-path: inset(0 0 0 100%);
//           }
//           100% {
//             clip-path: inset(0 100% 0 0);
//           }
//         }

//         .animate-border-spin {
//           animation: border-spin 3s linear infinite;
//         }
//       `}</style>
//     </>
//   );
// }

// export default Navbar;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Home, Building2, Globe2, UserCircle } from "lucide-react";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

// Custom Hamburger Icon Component to match your image
const HamburgerIcon = ({ size = 28, className = "", isScrolled = false }) => {
  // When the icon is inside the white circle, the lines must be dark.
  // We will force the lines to be dark gray/blue for visibility inside the white circle.
  // NOTE: This logic assumes the circle is always present for the icon.
  const lineClass = isScrolled
    ? "bg-gray-700 group-hover:bg-blue-600"
    : "bg-gray-700 group-hover:bg-blue-600";
  const transitionClass = "transition-colors duration-300";

  return (
    <div
      className={`flex flex-col items-end justify-center space-y-1 ${className}`}
      // This style controls the size of the icon lines/spacing inside the circle
      style={{ width: size * 0.7, height: size * 0.55 }}
    >
      {/* Top Line (Full width) */}
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>

      {/* Middle Line (Half width) */}
      <span
        className={`w-1/2 h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>

      {/* Bottom Line (Full width) */}
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>
    </div>
  );
};

function Navbar() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      className={`relative flex items-center gap-2 px-3 py-1 font-medium text-base xl:text-lg transition-all duration-300 group ${
        isScrolled ? "text-gray-900" : "text-white"
      } hover:text-blue-500 font-inter`}
    >
      <Icon
        size={18}
        className={`transition-colors duration-300 ${
          isScrolled
            ? "text-gray-700 group-hover:text-blue-600"
            : "text-white group-hover:text-blue-300"
        }`}
      />
      <span
        className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 
          after:w-0 after:h-[2px] after:bg-blue-600 
          after:transition-all after:duration-300 group-hover:after:w-full font-inter`}
      >
        {label}
      </span>
    </button>
  );

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-inter ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05]"
          onClick={() => navigate("/")}
        >
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-20 sm:h-25 cursor-pointer"
          />
        </div>

        {/* Desktop Menu + Enquire Button */}
        <div
          className={`hidden lg:flex items-center space-x-8 font-semibold ${
            isScrolled ? "text-gray-900" : "text-white"
          } font-inter`}
        >
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />

          {/* Enquire Now Button */}
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter" /* Added font-inter */
          >
            <span className="relative z-10 font-inter">Enquire Now</span>{" "}
            {/* Added font-inter */}
            {/* Thin white animated border */}
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
          </button>
        </div>

        {/* Sidebar Toggle (Custom Menu icon for mobile) */}
        <div className="flex items-center">
          <button
            // Mobile button now includes the white circle style
            className={`flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg transition-all duration-300 mr-3 lg:hidden group 
                hover:scale-110 hover:shadow-xl`}
            onClick={toggleSidebar}
            title="Open Menu"
          >
            {/* The icon itself is now always dark since its container is always white */}
            <HamburgerIcon size={28} isScrolled={true} />
          </button>

          {/* Desktop Sidebar Toggle (hidden on mobile/tablet) */}
          <button
            // Desktop button now includes the white circle style
            className={`hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md transition-all duration-300 group 
                hover:scale-110 ${
                  isScrolled ? "hover:shadow-lg" : "hover:shadow-xl"
                }`}
            onClick={toggleSidebar}
            title="Open Menu"
          >
            {/* The icon itself is now always dark since its container is always white */}
            <HamburgerIcon size={24} isScrolled={true} />
          </button>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Button Animation */}
      <style jsx>{`
        @keyframes border-spin {
          0% {
            clip-path: inset(0 100% 0 0);
          }
          25% {
            clip-path: inset(0 0 100% 0);
          }
          50% {
            clip-path: inset(100% 0 0 0);
          }
          75% {
            clip-path: inset(0 0 0 100%);
          }
          100% {
            clip-path: inset(0 100% 0 0);
          }
        }

        .animate-border-spin {
          animation: border-spin 3s linear infinite;
        }
      `}</style>
    </>
  );
}

export default Navbar;
