// // src/components/CommercialDetails.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import { FileDown } from "lucide-react";
// import API from "../../../Api/axiosConfig";

// const CommercialDetails = () => {
//   const { id } = useParams();
//   const [property, setProperty] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Helper function to format price
//   const formatPrice = (price) => {
//     if (typeof price === "string") return price;
//     if (price >= 10000000) {
//       return `₹${(price / 10000000).toFixed(2)} Cr`;
//     } else if (price >= 100000) {
//       return `₹${(price / 100000).toFixed(2)} Lac`;
//     } else {
//       return `₹${price.toLocaleString("en-IN")}`;
//     }
//   };

//   // Fetch commercial property by ID
//   useEffect(() => {
//     const fetchCommercialProperty = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await API.get(`/commercial-properties/${id}`);
        
//         if (response.data.success && response.data.data) {
//           // Format price if it's a number
//           const propertyData = response.data.data;
//           if (typeof propertyData.price === "number") {
//             propertyData.price = formatPrice(propertyData.price);
//           }
//           setProperty(propertyData);
//         } else {
//           setError(response.data.message || "Property not found");
//         }
//       } catch (err) {
//         console.error("Error fetching commercial property:", err);
//         // Handle different error scenarios
//         if (err.response) {
//           // Server responded with error status
//           const errorMessage = err.response.data?.message || err.response.data?.error || "Failed to load property details";
//           setError(errorMessage);
//         } else if (err.request) {
//           // Request was made but no response received
//           setError("Unable to connect to server. Please check your connection.");
//         } else {
//           // Something else happened
//           setError("Failed to load property details. Please try again later.");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//       fetchCommercialProperty();
//     }
//   }, [id]);

//   // Loading state
//   if (loading) {
//     return (
//       <div className="text-center mt-20">
//         <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
//         <p className="mt-4 text-gray-600">Loading property details...</p>
//       </div>
//     );
//   }

//   // Error state
//   if (error || !property) {
//     return (
//       <div className="text-center mt-20">
//         <p className="text-xl text-red-600">{error || "Property not found."}</p>
//         <Link
//           to="/commercial"
//           className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
//         >
//           Back to Commercial Properties
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24 flex flex-col lg:flex-row gap-8">
//       {/* ===== LEFT CONTENT ===== */}
//       <div className="flex-1 space-y-8">
//         {/* ===== HEADER INFO ===== */}
//         <div className="bg-white shadow-lg rounded-2xl p-6">
//           <div className="flex flex-col md:flex-row justify-between">
//             <div>
//               <h2 className="text-3xl font-bold text-gray-800">{property.price}</h2>

//               <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
//                 <p>
//                   EMI - <span className="font-semibold text-gray-800">₹19k</span>
//                 </p>
//                 <span>|</span>
//                 <Link
//                   to="#"
//                   className="text-blue-600 hover:underline font-medium"
//                 >
//                   Can I afford it?
//                 </Link>
//               </div>

//               <p className="text-gray-700 mt-2">
//                 Office Space For Sale in{" "}
//                 <span className="font-semibold">{property.complex}</span>,{" "}
//                 <span className="font-medium hover:underline cursor-pointer">
//                   {property.location}
//                 </span>
//               </p>
//             </div>

//             <div className="text-right text-sm text-gray-500">
//               <p>Posted on: {property.posted}</p>
//               <p>ID: {property.propertyId}</p>
//             </div>
//           </div>

//           {/* ===== IMAGE SECTION ===== */}
//           <div className="mt-5 grid grid-cols-3 gap-3">
//             {/* Main Large Image */}
//             <div className="col-span-2 relative">
//               <img
//                 src={property.image}
//                 alt={property.title}
//                 className="w-full h-64 md:h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-300 shadow-md"
//                 onError={(e) => (e.target.src = "/default-property.jpg")}
//               />
//             </div>

//             {/* Thumbnails */}
//             <div className="grid grid-rows-3 gap-3 overflow-y-auto max-h-80 pr-1">
//               {property.images && property.images.length > 0 ? (
//                 property.images.map((img, i) => (
//                   <img
//                     key={i}
//                     src={img}
//                     alt={`Thumbnail ${i + 1}`}
//                     className="w-full h-20 md:h-24 object-cover rounded-xl hover:scale-[1.03] transition-transform duration-300 shadow-sm cursor-pointer"
//                     onError={(e) => (e.target.src = "/default-property.jpg")}
//                   />
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-sm italic text-center col-span-full">
//                   No additional images available
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* ===== PROPERTY HIGHLIGHTS ===== */}
//           <div className="bg-gray-50 p-4 rounded-xl mt-5 flex flex-wrap gap-10 text-sm">
//             <div>
//               <p className="font-semibold text-gray-800">{property.furnishing}</p>
//             </div>
//             <div>
//               <p className="text-gray-600">Commercial Complex</p>
//               <p className="font-medium text-blue-700">{property.complex}</p>
//             </div>
//             <div>
//               <p className="text-gray-600">Carpet Area</p>
//               <p className="font-medium">
//                 {property.carpetArea} <br />
//                 <span className="text-gray-500 text-xs">
//                   {property.pricePerSqft}
//                 </span>
//               </p>
//             </div>
//             <div>
//               <p className="text-gray-600">Washroom</p>
//               <p className="font-medium">{property.washroom}</p>
//             </div>
//           </div>

//           {/* ===== ACTION BUTTONS ===== */}
//           <div className="flex flex-wrap gap-4 mt-6 border-t pt-4">
//             {/* <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-full">
//               Contact Agent
//             </button> */}
//             {/* <button className="border border-red-600 text-red-600 font-medium px-6 py-2.5 rounded-full hover:bg-red-50">
//               Get Phone No.
//             </button> */}
//           </div>
//         </div>

//         {/* ===== AMENITIES SECTION =====
//         <div className="bg-white shadow-lg rounded-2xl p-6">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">
//             Amenities
//           </h3>
//           <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 text-sm text-gray-700">
//             <p>🏋️‍♀️ Gymnasium</p>
//             <p>🔋 Power Backup</p>
//             <p>🛗 Lift</p>
//             <p>🚗 Parking</p>
//             <p>🏡 Security</p>
//             <p>🌿 Landscape Garden</p>
//           </div>
//         </div> */}

//         {/* ===== MORE DETAILS SECTION ===== */}
//         <div className="bg-white shadow-lg rounded-2xl p-6">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">
//             More Details
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 text-sm text-gray-700">
//             <p><span className="font-semibold">Price:</span> {property.moreDetails.price}</p>
//             <p><span className="font-semibold">Booking Amount:</span> {property.moreDetails.bookingAmount}</p>
//             <p><span className="font-semibold">Address:</span> {property.moreDetails.address}</p>
//             <p><span className="font-semibold">Floors Allowed:</span> {property.moreDetails.floorsAllowed}</p>
//             <p><span className="font-semibold">Landmarks:</span> {property.moreDetails.landmarks}</p>
//             <p><span className="font-semibold">Width of Road:</span> {property.moreDetails.widthOfRoad}</p>
//           </div>
//           <p className="mt-4 text-gray-600 text-sm leading-relaxed">
//             <span className="font-semibold">Description:</span> {property.moreDetails.description}
//           </p>

//           {/* Buttons */}
//           <div className="flex flex-wrap gap-4 mt-6 border-t pt-4">
//             {/* <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-full">
//               Contact Agent
//             </button> */}
//             {/* <button className="border border-red-600 text-red-600 font-medium px-6 py-2.5 rounded-full hover:bg-red-50">
//               Get Phone No.
//             </button> */}
//           </div>
//         </div>
//       </div>

//       {/* ===== RIGHT SIDEBAR ===== */}
//       {/* <div className="lg:w-1/4 flex flex-col gap-5">
//         <div className="bg-white rounded-2xl shadow p-5 sticky top-24"> */}
//           {/* <h3 className="text-lg font-semibold text-gray-800 mb-3">
//             Contact Agent
//           </h3> */}
//           {/* <p className="text-gray-600 text-sm mb-4">+91 9000000000</p> */}
//           {/* <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-full w-full">
//             Get Phone No.
//           </button> */}
//         {/* </div> */}

//         {/* <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2">
//           <FileDown size={18} /> Download Brochure
//         </button> */}
//        </div>
//     // </div>
//   );
// };

// export default CommercialDetails;






// src/components/CommercialDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FileDown } from "lucide-react";
// import API from "../../../Api/axiosConfig"; // Commented out for mock demonstration

// --- Mock Data for Demonstration ---
const MOCK_ID = "6552a420b9910d5718a99d45";

const mockPropertyDetail = {
  _id: MOCK_ID,
  title: "Premium Office Space in Viman Nagar",
  price: 15500000,
  complex: "Cyber City Phase 1",
  location: "Viman Nagar, Pune",
  carpetArea: "1200 Sq.ft",
  pricePerSqft: "₹12,916/sq.ft",
  washroom: "2 Attached",
  furnishing: "Fully Furnished (15 workstations, 2 cabins)",
  image: "https://i.pinimg.com/1200x/69/91/a0/6991a06d2c0dfea1f6efa46286d65a81.jpg",
  images: [
    "https://i.pinimg.com/1200x/69/91/a0/6991a06d2c0dfea1f6efa46286d65a81.jpg",
    "https://i.pinimg.com/1200x/69/91/a0/6991a06d2c0dfea1f6efa46286d65a81.jpg",
    "https://i.pinimg.com/1200x/69/91/a0/6991a06d2c0dfea1f6efa46286d65a81.jpg",
  ],
  posted: "Nov 12, 2025",
  propertyId: "CSW-100293",
  moreDetails: {
    price: "₹1.55 Crore",
    bookingAmount: "₹5,00,000",
    address: "5th Floor, Block A, Cyber City, Viman Nagar, Pune - 411014",
    floorsAllowed: "10",
    landmarks: "Near Inorbit Mall, Opposite Pune Airport",
    widthOfRoad: "80 ft",
    description: "This is a prime commercial office space perfect for IT/ITES companies. It features modern glass facade, central air conditioning, dedicated high-speed lifts, and 2 reserved parking slots. Excellent connectivity to the airport and major highways. Ready for immediate possession.",
  },
};
// ---------------------------------

const CommercialDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to format price
  const formatPrice = (price) => {
    if (typeof price === "string") return price;
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lac`;
    } else {
      return `₹${price.toLocaleString("en-IN")}`;
    }
  };

  // Fetch commercial property by ID
  useEffect(() => {
    const fetchCommercialProperty = async () => {
      try {
        setLoading(true);
        setError(null);

        // --- MOCK LOGIC START: Replacing API call ---
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate loading delay

        let responseData = null;
        if (id === MOCK_ID || id === "mock-id") { // Use a specific ID from the URL to show data
            responseData = mockPropertyDetail;
        } else {
            // Simulate 404 error if ID doesn't match mock data
            throw new Error("Property not found on the server.");
        }

        // Simulate successful response
        if (responseData) {
          // Format price if it's a number
          const propertyData = { ...responseData };
          if (typeof propertyData.price === "number") {
            propertyData.price = formatPrice(propertyData.price);
          }
          setProperty(propertyData);
        } else {
          setError("Property not found");
        }
        // --- MOCK LOGIC END ---

        /*
        // ORIGINAL API LOGIC:
        // const response = await API.get(`/commercial-properties/${id}`);
        // if (response.data.success && response.data.data) {
        //   const propertyData = response.data.data;
        //   if (typeof propertyData.price === "number") {
        //     propertyData.price = formatPrice(propertyData.price);
        //   }
        //   setProperty(propertyData);
        // } else {
        //   setError(response.data.message || "Property not found");
        // }
        */

      } catch (err) {
        console.error("Error fetching commercial property:", err);
        setError(err.message || "Failed to load property details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCommercialProperty();
    }
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="text-center mt-20 p-8">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        <p className="mt-4 text-lg text-gray-600">Loading property details...</p>
      </div>
    );
  }

  // Error state
  if (error || !property) {
    return (
      <div className="text-center mt-20 p-8">
        <p className="text-xl text-red-600 mb-6">❌ {error || "Property not found."}</p>
        <Link
          to="/commercial"
          className="mt-4 inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors shadow-lg"
        >
          Back to Commercial Properties
        </Link>
      </div>
    );
  }

  // Final Render
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 mb-20">
      <Link
        to="/commercial"
        className="text-blue-600 hover:text-red-600 transition-colors flex items-center gap-1 font-medium mb-8"
      >
        ← Back to Listings
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ===== LEFT CONTENT (Property Details) ===== */}
        <div className="flex-1 space-y-8">
          {/* ===== HEADER INFO & GALLERY ===== */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between mb-4 pb-4 border-b">
              <div>
                <h2 className="text-4xl font-extrabold text-red-600">
                  {property.price}
                </h2>
                <div className="flex items-center gap-3 text-base text-gray-600 mt-2">
                  <p>
                    EMI starts at{" "}
                    <span className="font-bold text-gray-800">₹19k/month</span>
                  </p>
                  <span>|</span>
                  <Link
                    to="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Calculate Loan
                  </Link>
                </div>
                <p className="text-gray-700 mt-3 text-lg">
                  **{property.title}** in{" "}
                  <span className="font-semibold">{property.complex}</span>,{" "}
                  <span className="font-medium hover:underline cursor-pointer">
                    {property.location}
                  </span>
                </p>
              </div>

              <div className="text-right text-sm text-gray-500 mt-4 md:mt-0">
                <p>Posted on: <span className="font-medium">{property.posted}</span></p>
                <p>Property ID: <span className="font-medium">{property.propertyId}</span></p>
              </div>
            </div>

            {/* ===== IMAGE GALLERY ===== */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {/* Main Large Image */}
              <div className="col-span-3 lg:col-span-2 relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-80 md:h-96 object-cover rounded-xl hover:scale-[1.01] transition-transform duration-300 shadow-lg"
                  onError={(e) => (e.target.src = "/default-property.jpg")}
                />
                {property.furnishing && (
                    <span className="absolute top-4 left-4 bg-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-full shadow-lg">
                        {property.furnishing}
                    </span>
                )}
              </div>

              {/* Thumbnails */}
              <div className="hidden lg:grid grid-rows-3 gap-3 overflow-y-auto max-h-96 pr-1">
                {property.images && property.images.length > 0 ? (
                  property.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-28 object-cover rounded-xl hover:opacity-80 transition-opacity duration-300 shadow-sm cursor-pointer border-2 border-gray-100"
                      onError={(e) => (e.target.src = "/default-property.jpg")}
                    />
                  ))
                ) : (
                  <p className="text-gray-500 text-sm italic text-center col-span-full pt-10">
                    No additional images available
                  </p>
                )}
              </div>
            </div>

            {/* ===== PROPERTY HIGHLIGHTS ===== */}
            <div className="bg-red-50 p-5 rounded-xl mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-l-4 border-red-500">
              <div className="text-center">
                <p className="text-gray-600 font-medium">Carpet Area</p>
                <p className="font-extrabold text-lg text-gray-800 mt-1">{property.carpetArea}</p>
                <p className="text-gray-500 text-xs">{property.pricePerSqft}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 font-medium">Washrooms</p>
                <p className="font-extrabold text-lg text-gray-800 mt-1">{property.washroom}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 font-medium">Complex Name</p>
                <p className="font-extrabold text-lg text-blue-700 mt-1">{property.complex}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 font-medium">Type</p>
                <p className="font-extrabold text-lg text-gray-800 mt-1">Office/Retail</p>
              </div>
            </div>
          </div>

          {/* ===== MORE DETAILS SECTION (Your original section) ===== */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
              Detailed Property Information
            </h3>
            <p className="mb-6 text-gray-600 text-base leading-relaxed">
              <span className="font-semibold text-gray-800">Description:</span>{" "}
              {property.moreDetails.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-10 text-base text-gray-700">
              <p>
                <span className="font-semibold text-gray-800">Final Price:</span>{" "}
                {property.moreDetails.price}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Booking Amount:</span>{" "}
                {property.moreDetails.bookingAmount}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Address:</span>{" "}
                {property.moreDetails.address}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Floors Allowed:</span>{" "}
                {property.moreDetails.floorsAllowed}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Landmarks:</span>{" "}
                {property.moreDetails.landmarks}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Road Width:</span>{" "}
                {property.moreDetails.widthOfRoad}
              </p>
            </div>
          </div>
        </div>

        {/* ===== RIGHT SIDEBAR (Contact/Action) ===== */}
        <div className="lg:w-1/4 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24 border border-red-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Connect with Expert
            </h3>
            <p className="text-red-600 font-semibold text-2xl mb-4">
              +91 90000 00000
            </p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-lg w-full transition-colors shadow-md text-lg">
              Contact Agent
            </button>
            <button className="mt-3 border border-red-600 text-red-600 font-semibold px-5 py-3 rounded-lg w-full hover:bg-red-50 transition-colors text-lg">
              Get Call Back
            </button>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-3 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-colors">
            <FileDown size={20} /> Download Brochure (PDF)
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommercialDetails;