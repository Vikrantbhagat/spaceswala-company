// src/components/exploreproperties/newproject/ProjectDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import projectsData from "./ProjectData"; // ✅ Make sure this file exists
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

  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      {/* 🧭 Navbar */}
      <Navbar />

      {/* 🏙️ Hero Section */}
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${project.image || "https://images.pexels.com/photos/261146/pexels-photo-261146.jpeg"})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-6xl font-light mb-4 drop-shadow-lg">
            {project.name}
          </h1>
          <p className="text-lg md:text-xl font-semibold text-blue-200">
            {project.city} • {project.status} • {project.category}
          </p>
        </motion.div>
      </section>

      {/* 📋 Project Details Section */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        {/* 🔙 Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-8 transition"
        >
          <ArrowLeft className="mr-2" size={18} /> Back to Projects
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          {/* 🏗️ Left: Project Image */}
          <motion.img
            src={project.image}
            alt={project.name}
            className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* 📄 Right: Project Info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              {project.name}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="space-y-3 text-gray-700">
              <p>
                <strong>🏠 Type:</strong> {project.type}
              </p>
              <p>
                <strong>📍 Location:</strong> {project.location || project.city}
              </p>
              <p>
                <strong>💰 Budget:</strong> {project.budget}
              </p>
              <p>
                <strong>📅 Status:</strong> {project.status}
              </p>
              <p>
                <strong>🏢 Category:</strong> {project.category}
              </p>
            </div>

            {/* 🔗 Learn More Button */}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md"
              >
                Visit Project Website
              </a>
            )}
          </motion.div>
        </div>

        {/* 🌟 Highlights Section */}
        {project.highlights && project.highlights.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-16 bg-white rounded-2xl shadow-md p-8"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Project Highlights
            </h3>
            <ul className="grid md:grid-cols-2 gap-4 list-disc list-inside text-gray-700">
              {project.highlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
