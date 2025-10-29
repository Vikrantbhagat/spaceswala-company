// src/components/CommercialDetails.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import commercialData from "./CommercialData";
import { FileDown } from "lucide-react";

const CommercialDetails = () => {
  const { id } = useParams();
  const property = commercialData.find((p) => p.id === parseInt(id));

  if (!property) {
    return <div className="text-center mt-20 text-xl">Property not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24 flex flex-col lg:flex-row gap-8">
      {/* ===== LEFT CONTENT ===== */}
      <div className="flex-1 space-y-8">
        {/* ===== HEADER INFO ===== */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <div className="flex flex-col md:flex-row justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{property.price}</h2>

              <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                <p>
                  EMI - <span className="font-semibold text-gray-800">₹19k</span>
                </p>
                <span>|</span>
                <Link
                  to="#"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Can I afford it?
                </Link>
              </div>

              <p className="text-gray-700 mt-2">
                Office Space For Sale in{" "}
                <span className="font-semibold">{property.complex}</span>,{" "}
                <span className="text-blue-700 font-medium hover:underline cursor-pointer">
                  {property.location}
                </span>
              </p>
            </div>

            <div className="text-right text-sm text-gray-500">
              <p>Posted on: {property.posted}</p>
              <p>ID: {property.propertyId}</p>
            </div>
          </div>

          {/* ===== IMAGE SECTION ===== */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {/* Main Large Image */}
            <div className="col-span-2 relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-64 md:h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-300 shadow-md"
                onError={(e) => (e.target.src = "/default-property.jpg")}
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-rows-3 gap-3 overflow-y-auto max-h-80 pr-1">
              {property.images && property.images.length > 0 ? (
                property.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-20 md:h-24 object-cover rounded-xl hover:scale-[1.03] transition-transform duration-300 shadow-sm cursor-pointer"
                    onError={(e) => (e.target.src = "/default-property.jpg")}
                  />
                ))
              ) : (
                <p className="text-gray-500 text-sm italic text-center col-span-full">
                  No additional images available
                </p>
              )}
            </div>
          </div>

          {/* ===== PROPERTY HIGHLIGHTS ===== */}
          <div className="bg-gray-50 p-4 rounded-xl mt-5 flex flex-wrap gap-10 text-sm">
            <div>
              <p className="font-semibold text-gray-800">Unfurnished</p>
            </div>
            <div>
              <p className="text-gray-600">Commercial Complex</p>
              <p className="font-medium text-blue-700">{property.complex}</p>
            </div>
            <div>
              <p className="text-gray-600">Carpet Area</p>
              <p className="font-medium">
                {property.carpetArea} <br />
                <span className="text-gray-500 text-xs">
                  {property.pricePerSqft}
                </span>
              </p>
            </div>
            <div>
              <p className="text-gray-600">Washroom</p>
              <p className="font-medium">{property.washroom}</p>
            </div>
          </div>

          {/* ===== ACTION BUTTONS ===== */}
          <div className="flex flex-wrap gap-4 mt-6 border-t pt-4">
            {/* <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-full">
              Contact Agent
            </button> */}
            {/* <button className="border border-red-600 text-red-600 font-medium px-6 py-2.5 rounded-full hover:bg-red-50">
              Get Phone No.
            </button> */}
          </div>
        </div>

        {/* ===== AMENITIES SECTION =====
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Amenities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 text-sm text-gray-700">
            <p>🏋️‍♀️ Gymnasium</p>
            <p>🔋 Power Backup</p>
            <p>🛗 Lift</p>
            <p>🚗 Parking</p>
            <p>🏡 Security</p>
            <p>🌿 Landscape Garden</p>
          </div>
        </div> */}

        {/* ===== MORE DETAILS SECTION ===== */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            More Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 text-sm text-gray-700">
            <p><span className="font-semibold">Price:</span> {property.moreDetails.price}</p>
            <p><span className="font-semibold">Booking Amount:</span> {property.moreDetails.bookingAmount}</p>
            <p><span className="font-semibold">Address:</span> {property.moreDetails.address}</p>
            <p><span className="font-semibold">Floors Allowed:</span> {property.moreDetails.floorsAllowed}</p>
            <p><span className="font-semibold">Landmarks:</span> {property.moreDetails.landmarks}</p>
            <p><span className="font-semibold">Width of Road:</span> {property.moreDetails.widthOfRoad}</p>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            <span className="font-semibold">Description:</span> {property.moreDetails.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-6 border-t pt-4">
            {/* <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-full">
              Contact Agent
            </button> */}
            {/* <button className="border border-red-600 text-red-600 font-medium px-6 py-2.5 rounded-full hover:bg-red-50">
              Get Phone No.
            </button> */}
          </div>
        </div>
      </div>

      {/* ===== RIGHT SIDEBAR ===== */}
      {/* <div className="lg:w-1/4 flex flex-col gap-5">
        <div className="bg-white rounded-2xl shadow p-5 sticky top-24"> */}
          {/* <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Contact Agent
          </h3> */}
          {/* <p className="text-gray-600 text-sm mb-4">+91 9000000000</p> */}
          {/* <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-full w-full">
            Get Phone No.
          </button> */}
        {/* </div> */}

        {/* <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2">
          <FileDown size={18} /> Download Brochure
        </button> */}
      // </div>
    // </div>
  );
};

export default CommercialDetails;
