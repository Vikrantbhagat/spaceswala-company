// src/components/exploreproperties/newproject/ProjectDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Home, 
  Building, 
  Star, 
  Users, 
  Car, 
  Ruler,
  Bath,
  Bed,
  Wifi,
  Dumbbell,
  TreePine,
  Shield,
  Camera,
  Phone,
  Mail,
  Share2,
  Heart
} from "lucide-react";
import projectsData from "./ProjectData";
import Navbar from "../../../common/Navbar";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the selected project by ID
  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="text-center mt-20 text-xl text-gray-700">
        Project not found.
      </div>
    );
  }

  // Enhanced project data with additional details
  const enhancedProject = {
    ...project,
    // Additional details for demonstration
    builder: {
      name: "Spaceswala Developers",
      rating: 4.8,
      projectsCompleted: 47,
      yearsExperience: 12,
      contact: "+91 9876543210",
      email: "contact@spaceswala.com"
    },
    additionalDetails: {
      reraRegistered: true,
      possessionDate: "Dec 2025",
      totalUnits: 120,
      availableUnits: 24,
      floorPlans: ["2BHK", "3BHK", "4BHK"],
      facing: "North-East"
    },
    gallery: [
      project.image,
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFwYXJ0bWVudHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBhcnRtZW50fGVufDB8fDB8fHww&w=1000&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFwYXJ0bWVudHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80"
    ],
    location: {
      address: "Sector 45, Gurugram, Haryana 122001",
      landmarks: ["5 mins from Metro Station", "10 mins from Shopping Mall", "15 mins from Airport"],
      mapUrl: "https://maps.google.com/?q=Gurugram+Sector+45"
    }
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      {/* 🧭 Navbar */}
      <Navbar />

      {/* 🏙️ Hero Section */}
      <section className="relative h-[60vh] bg-cover bg-center flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${project.image})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        <div className="relative w-full pb-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto text-white"
          >
            {/* Status Badge */}
            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
              project.status.includes("New") ? "bg-green-500" :
              project.status.includes("Upcoming") ? "bg-purple-500" :
              "bg-blue-500"
            }`}>
              <Calendar size={16} className="mr-2" />
              {project.status}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-2xl">
              {project.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-lg">
              <div className="flex items-center">
                <MapPin size={20} className="mr-2 text-blue-300" />
                <span>{project.city}</span>
              </div>
              <div className="flex items-center">
                {project.category === "Residential" ? (
                  <Home size={20} className="mr-2 text-green-300" />
                ) : (
                  <Building size={20} className="mr-2 text-orange-300" />
                )}
                <span>{project.category}</span>
              </div>
              <div className="flex items-center">
                <Star size={20} className="mr-2 text-yellow-400" />
                <span>{project.rating || "4.5"}/5</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 📋 Project Details Section */}
      <div className="max-w-7xl mx-auto py-12 px-6">
        {/* 🔙 Back Button & Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800 transition px-4 py-2 rounded-lg hover:bg-blue-50"
          >
            <ArrowLeft className="mr-2" size={18} />
            Back to Projects
          </button>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Heart size={18} />
              Save
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Project Overview</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                {project.description || "A premium residential development offering luxurious living spaces with world-class amenities and modern architecture."}
              </p>

              {/* Key Specifications */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                {project.specs?.bedrooms && (
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <Bed className="mx-auto mb-2 text-blue-600" size={24} />
                    <div className="text-lg font-semibold text-gray-800">{project.specs.bedrooms}</div>
                    <div className="text-sm text-gray-600">Bedrooms</div>
                  </div>
                )}
                {project.specs?.bathrooms && (
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <Bath className="mx-auto mb-2 text-green-600" size={24} />
                    <div className="text-lg font-semibold text-gray-800">{project.specs.bathrooms}</div>
                    <div className="text-sm text-gray-600">Bathrooms</div>
                  </div>
                )}
                {project.specs?.area && (
                  <div className="text-center p-4 bg-orange-50 rounded-xl">
                    <Ruler className="mx-auto mb-2 text-orange-600" size={24} />
                    <div className="text-lg font-semibold text-gray-800">{project.specs.area}</div>
                    <div className="text-sm text-gray-600">Area</div>
                  </div>
                )}
                {project.specs?.parking && (
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <Car className="mx-auto mb-2 text-purple-600" size={24} />
                    <div className="text-lg font-semibold text-gray-800">{project.specs.parking}</div>
                    <div className="text-sm text-gray-600">Parking</div>
                  </div>
                )}
              </div>

              {/* Detailed Specifications */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Project Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Project Type</span>
                      <span className="font-semibold">{project.type}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Category</span>
                      <span className="font-semibold">{project.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Status</span>
                      <span className="font-semibold">{project.status}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">RERA Registered</span>
                      <span className="font-semibold text-green-600">Yes</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Unit Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Total Units</span>
                      <span className="font-semibold">120</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Available Units</span>
                      <span className="font-semibold">24</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Possession</span>
                      <span className="font-semibold">Dec 2025</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Facing</span>
                      <span className="font-semibold">North-East</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Amenities Section */}
            {project.amenities && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Amenities & Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {project.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {amenity.includes("Pool") && <TreePine size={18} className="text-blue-600" />}
                        {amenity.includes("Gym") && <Dumbbell size={18} className="text-green-600" />}
                        {amenity.includes("Security") && <Shield size={18} className="text-red-600" />}
                        {amenity.includes("WiFi") && <Wifi size={18} className="text-purple-600" />}
                        {!amenity.includes("Pool") && !amenity.includes("Gym") && !amenity.includes("Security") && !amenity.includes("WiFi") && 
                         <Star size={18} className="text-orange-600" />}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Gallery Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Project Gallery</h2>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800">
                  <Camera size={18} />
                  View All
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {enhancedProject.gallery.slice(0, 4).map((image, index) => (
                  <div key={index} className="aspect-square rounded-xl overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-110 transition duration-300"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Location</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-red-500 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-800">{enhancedProject.location.address}</p>
                    <div className="mt-2 space-y-1">
                      {enhancedProject.location.landmarks.map((landmark, index) => (
                        <p key={index} className="text-sm text-gray-600">• {landmark}</p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
                  <p className="text-gray-500">Interactive Map Would Appear Here</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Price & CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-6"
            >
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">Starting Price</p>
                <p className="text-3xl font-bold text-gray-800">{project.budget}</p>
                <p className="text-sm text-gray-500 mt-1">All Inclusive Price</p>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg">
                  Book Site Visit
                </button>
                <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition">
                  Download Brochure
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition">
                  <Phone size={18} className="inline mr-2" />
                  Call Now
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  🎯 Limited Time Offer: Get 5% Early Bird Discount
                </p>
              </div>
            </motion.div>

            {/* Builder Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">Builder Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Builder</span>
                  <span className="font-semibold">{enhancedProject.builder.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="font-semibold">{enhancedProject.builder.rating}/5</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Projects</span>
                  <span className="font-semibold">{enhancedProject.builder.projectsCompleted}+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold">{enhancedProject.builder.yearsExperience} Years</span>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Sales</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gray-500" />
                  <span className="text-gray-700">{enhancedProject.builder.contact}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gray-500" />
                  <span className="text-gray-700">{enhancedProject.builder.email}</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                Request Call Back
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;