// src/components/projects/ProjectDetail.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import projectsData from "./ProjectsData";
import Navbar from "../../../common/Navbar"; // Adjust path

// Amenity Icon Component
const AmenityIcon = ({ src, title }) => (
  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center flex flex-col items-center justify-center">
    <img src={src} alt={title} className="w-full h-32 object-contain mb-2" />
    <p className="font-medium text-gray-700">{title}</p>
  </div>
);

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFullScreen, setIsFullScreen] = useState(false);

  const project = projectsData.find((p) => p.id === parseInt(id));

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/projects");
    }
  };

  // EMI Calculator state
  const [loanAmount, setLoanAmount] = useState(30000);
  const [advance, setAdvance] = useState(6000);
  const [duration, setDuration] = useState(25);
  const [interest, setInterest] = useState(7);

  const calculateEMI = () => {
    const principal = loanAmount - advance;
    const monthlyRate = interest / (12 * 100);
    const n = duration * 12;
    if (monthlyRate === 0) return principal / n;
    return (
      (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
      (Math.pow(1 + monthlyRate, n) - 1)
    );
  };

  const emi = Math.round(calculateEMI());

  if (!project) {
    return (
      <p className="text-center mt-24 text-gray-500 font-sans">
        Project not found.
      </p>
    );
  }

  return (
    <div className="font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Project Image */}
      <div
        className="relative w-full h-[90vh] md:h-[100vh] mb-12 overflow-hidden rounded-2xl shadow-lg cursor-pointer"
        onClick={() => setIsFullScreen(true)}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />

        {/* Back Button - Top Left */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleBack();
          }}
          className="absolute top-20 left-5 z-50 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition"
        >
          ← Back
        </button>

        {/* Project title and city/type */}
        <div className="absolute bottom-5 left-5 bg-black bg-opacity-50 text-white p-3 rounded-lg">
          <h2 className="text-xl font-semibold">{project.title}</h2>
          <p className="text-sm">
            {project.city} • {project.type}
          </p>
        </div>
      </div>

      {/* Full-Screen Modal */}
      {isFullScreen && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex flex-col items-center justify-center p-4 overflow-auto"
          onClick={() => setIsFullScreen(false)}
        >
          <img
            src={project.image}
            alt={project.title}
            className="max-h-[90vh] w-auto object-contain rounded-lg shadow-lg mb-6"
          />
          <div className="text-center text-white max-w-2xl">
            <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
            <p className="text-lg mb-2">
              {project.city} • {project.type}
            </p>
            <p className="text-gray-200">
              Modern living with luxury amenities, easy connectivity, and
              resort-style environment.
            </p>
          </div>
          <button
            className="mt-6 bg-indigo-600 px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
            onClick={() => setIsFullScreen(false)}
          >
            Close
          </button>
        </div>
      )}

      {/* Page Content */}
      <div className="max-w-6xl mx-auto px-4">
        {/* Overview */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mb-8">
          <h2 className="text-3xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-700 leading-relaxed">
            At {project.title}, modern living blends seamlessly with nature and
            connectivity. With wide roads, lush green surroundings, and
            effortless access to major roads, every day unfolds in a world of
            convenience and calm. Build your future in a resort-inspired
            community designed for luxury and peace.
          </p>
        </div>

        {/* Price + EMI */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8 space-y-6">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Price</h2>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
            <p className="text-gray-700 font-medium">Plots / Residences</p>
            <p className="text-2xl font-bold text-indigo-600">₹1.50 Cr. onwards</p>
            <p className="text-gray-500 text-sm">
              GST, AMC, IFMS & other charges additional*
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
            <h3 className="text-xl font-semibold text-gray-800">EMI Calculator</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Loan Amount"
              />
              <input
                type="number"
                value={advance}
                onChange={(e) => setAdvance(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Advance Payment"
              />
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Duration (Years)"
              />
              <input
                type="number"
                value={interest}
                onChange={(e) => setInterest(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                placeholder="Interest Rate (%)"
              />
            </div>
            <div className="mt-4 bg-white p-4 rounded-lg border border-gray-200 text-center">
              <p className="text-gray-600 font-medium">Estimated Monthly EMI</p>
              <p className="text-3xl font-bold text-indigo-600 mt-2">₹{emi} / month</p>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 space-y-6">

  <p className="text-gray-700 text-center mb-2 font-medium">
    RESORT-THEMED LIVING, CRAFTED FOR YOU
  </p>
  <p className="text-gray-500 text-center mb-6">
    A luxury resort-inspired community, offering residents a calm yet opulent lifestyle with unparalleled amenities giving a touch of luxury to everyday living.
  </p>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
    <AmenityIcon 
      title="Open Community Space" 
      src="https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/amenity-icons-01-cmf52bro70010c8ph2t46eghq.png" 
    />
    <AmenityIcon 
      title="The Verdania Enclave" 
      src="https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/amenity-icons-02-cmf52eiff0014c8phcn8z147o.png" 
    />
    <AmenityIcon 
      title="Resort Themed Landscape" 
      src="https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/amenity-icons-04-cmf52f5930016c8phgbti5623.png" 
    />
    <AmenityIcon 
      title="Kids' Play Area" 
      src="https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/amenity-icons-05-cmf52fgt20017c8ph5zidfwv3.png" 
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default ProjectDetail;
