import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, Phone, Mail, Clock, Calendar, MapPin, CheckCircle } from "lucide-react"; 
import properties from "./PropertiesData"; // Import your data here

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // State to manage the active tab: 'details', 'overview', or 'amenities'
  const [activeTab, setActiveTab] = useState("details"); 

  const property = properties.find((p) => p.id.toString() === id);

  if (!property) {
    return (
      <div className="p-10 bg-white min-h-screen flex flex-col items-center justify-center">
        <p className="text-2xl text-red-500 font-semibold">Property not found</p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Back to Properties
        </button>
      </div>
    );
  }

  // Helper function to render a detail row for the table
  const DetailRow = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-100">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-700">{value}</span>
    </div>
  );
  
  // --- Tab Content Components ---

  const DetailsContent = () => (
    <>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Overview</h2>
      <p className="text-gray-600 leading-relaxed mb-6">
        {property.overview.description}
      </p>
      
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Property Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {/* Basic Details */}
        <div>
          <h3 className="text-lg font-semibold mt-4 mb-2">Basic Information</h3>
          <DetailRow label="Type" value={property.details.type} />
          <DetailRow label="Floor" value={property.details.floor} />
          <DetailRow label="Furnishing" value={property.details.furnishing} />
          <DetailRow label="Facing" value={property.details.facing} />
          <DetailRow label="Overlooking" value={property.details.overlooking} />
        </div>
        
        {/* Area and Status Details */}
        <div>
          <h3 className="text-lg font-semibold mt-4 mb-2">Area & Status</h3>
          <DetailRow label="Super Area" value={property.details.superArea} />
          <DetailRow label="Carpet Area" value={property.details.carpetArea} />
          <DetailRow label="Status" value={property.details.status} />
          <DetailRow label="Possession" value={property.details.possession} />
          <DetailRow label="Transaction" value={property.details.transactionType} />
        </div>
      </div>
    </>
  );

  const OverviewContent = () => (
    <>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Detailed Overview</h2>
      <p className="text-gray-600 leading-relaxed mb-6">
        {/* Using the short description for a fallback for demonstration */}
        {property.overview.longDescription || property.overview.description}
      </p>
      <p className="text-gray-600 leading-relaxed">
        This section provides comprehensive details about the locality, development history, and architectural highlights of the property.
      </p>
      {property.overview.keyPoints && (
        <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
          {property.overview.keyPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      )}
    </>
  );

  const AmenitiesContent = () => {
    // Static list of amenities as requested
    const staticAmenities = [
      "Swimming Pool", "Gymnasium", "Parking", "Power Backup", 
      "Children's Play Area", "Security", "Lift", "Club House", 
      "Gas Pipeline"
    ];

    return (
      <>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Premium Amenities</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {staticAmenities.map((amenity, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
              {/* Using CheckCircle icon for the list item */}
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{amenity}</span>
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "details":
        return <DetailsContent />;
      case "overview":
        return <OverviewContent />;
      case "amenities":
        return <AmenitiesContent />;
      default:
        return <DetailsContent />;
    }
  };

  // Helper for tab button styles
  const getTabClasses = (tabName) => 
    `py-2 px-1 text-base font-bold transition ${
      activeTab === tabName
        ? 'text-blue-600 border-b-2 border-blue-600'
        : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent font-medium'
    }`;


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Button */}
        <button
            onClick={() => navigate(-1)}
            className="mb-4 text-blue-600 font-semibold flex items-center hover:text-blue-800 transition"
        >
          <span className="text-2xl font-light mr-1">←</span> Back to all properties
        </button>

        {/* Main Layout: Property Info (2/3 width) and Sidebar (1/3 width) */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left Column: Images, Description, and Details */}
          <div className="flex-1 lg:w-2/3 space-y-6">
            
            {/* Header Block */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-extrabold text-gray-800">{property.title}</h1>
                  <p className="text-lg text-gray-500 flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-blue-500" /> {property.location}
                  </p>
                </div>
                <p className="text-4xl font-extrabold text-blue-600">
                  {property.price}
                </p>
              </div>
            </div>

            {/* Images Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {property.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${property.title} ${index + 1}`}
                  className="w-full h-56 object-cover rounded-xl shadow-md"
                />
              ))}
            </div>

            {/* Details and Overview Section - TABBED CONTENT */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              
              {/* Tab Navigation */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8" aria-label="Tabs">
                  <button 
                    onClick={() => setActiveTab("details")} 
                    className={getTabClasses("details")}
                  >
                    Details
                  </button>
                  <button 
                    onClick={() => setActiveTab("overview")} 
                    className={getTabClasses("overview")}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab("amenities")} 
                    className={getTabClasses("amenities")}
                  >
                    Amenities
                  </button>
                </nav>
              </div>

              {/* RENDER ACTIVE TAB CONTENT */}
              {renderTabContent()}

            </div>
          </div>

          {/* Right Column: Agent, Schedule, Loan Calculator (Sidebar) */}
          <div className="lg:w-1/3 space-y-6">

            {/* Contact Agent Card (Matching screenshot) */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-600">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Contact Agent</h2>
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src="https://i.imgur.com/eBf7qQz.png" // Placeholder for Agent Avatar
                  alt={property.agent.name} 
                  className="w-16 h-16 rounded-full object-cover border-4 border-gray-100" 
                />
                <div>
                  <p className="text-lg font-bold text-gray-800">{property.agent.name}</p>
                  <p className="text-sm text-gray-500">{property.agent.specialTag}</p>
                  <div className="flex items-center text-yellow-500 text-sm mt-1">
                    <div className="flex">{Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(property.agent.rating) ? 'fill-yellow-500' : 'stroke-yellow-500'}`} />
                    ))}</div>
                    <span className="ml-2 text-gray-600 text-xs">({property.agent.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 mb-2 hover:bg-blue-700 transition">
                <Phone className="w-5 h-5" />
                <span>{property.agent.phone}</span>
              </button>
              <button className="w-full bg-blue-50 text-blue-600 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 border border-blue-200 hover:bg-blue-100 transition">
                <Mail className="w-5 h-5" />
                <span>{property.agent.email}</span>
              </button>
            </div>

            {/* Schedule a Visit Card (Matching screenshot) */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Schedule a Visit</h2>
              <div className="space-y-4">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                  />
                </div>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none text-gray-700">
                    <option>Select a Time</option>
                    <option>10:00 AM - 11:00 AM</option>
                    <option>02:00 PM - 03:00 PM</option>
                  </select>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold mt-2 hover:bg-green-700 transition">
                  Schedule Visit
                </button>
              </div>
            </div>

            {/* Home Loan Calculator Card (Matching screenshot) */}
            {property.details.loanAmount && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Home Loan Calculator</h2>
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-gray-600">Loan Amount (₹)</div>
                      <input
                          type="number"
                          defaultValue={property.details.loanAmount}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="text-sm font-medium text-gray-600">Interest Rate (%)</div>
                      <input
                          type="number"
                          defaultValue={property.details.interestRate}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="text-sm font-medium text-gray-600">Loan Tenure (Years)</div>
                      <input
                          type="number"
                          defaultValue={property.details.loanTenure}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Calculation Results */}
                    <div className="mt-6 pt-4 border-t border-gray-200 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-700">Monthly EMI</span>
                            <span className="text-xl font-extrabold text-blue-600">
                                ₹{property.details.monthlyEMI?.toLocaleString('en-IN')}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Total Interest Payable</span>
                            <span className="font-semibold text-gray-700">
                                ₹{property.details.totalInterestPayable?.toLocaleString('en-IN')}
                            </span>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;