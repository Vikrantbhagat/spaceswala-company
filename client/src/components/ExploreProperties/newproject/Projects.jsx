import React, { useState, useEffect } from "react";
import { motion } from "framer-motion"; // ✅ Import animation
import projectsData from "./ProjectsData";
import ProjectCard from "./ProjectCard";
import ProjectFilterBar from "./ProjectFilterBar";

const Projects = () => {
  const [filters, setFilters] = useState({
    residential: "Residential", // default category
    city: "",
    type: "",
    status: "",
    budget: "",
  });

  // 🧭 Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // 🔍 Apply all filters including status
  const filteredProjects = projectsData.filter((project) => {
    if (filters.residential && project.category !== filters.residential)
      return false;
    if (filters.city && project.city !== filters.city) return false;
    if (filters.type && project.type !== filters.type) return false;
    if (filters.status && project.status !== filters.status) return false;
    if (filters.budget && project.budget !== filters.budget) return false;
    return true;
  });

  // 🏠 Divide projects by category
  const residentialProjects = filteredProjects.filter(
    (p) => p.category === "Residential"
  );
  const commercialProjects = filteredProjects.filter(
    (p) => p.category === "Commercial"
  );

  // 🏷️ Dynamic title based on selected status
  const getSectionTitle = () => {
    if (filters.status.toLowerCase().includes("upcoming")) {
      return "Upcoming Project Properties";
    } else if (filters.status.toLowerCase().includes("new")) {
      return "New Project Properties";
    }
    return "All Projects";
  };

  return (
    <div className="font-sans">
      {/* 🏢 Hero Section */}
      <section
        className="relative h-[80vh] w-full bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            // ✅ Updated modern real estate background
            "url('https://i.pinimg.com/736x/69/91/a0/6991a06d2c0dfea1f6efa46286d65a81.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center px-6 max-w-3xl mx-auto text-white">
          {/* ✨ Sliding Pop-up Title Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-light mb-6 leading-tight drop-shadow-lg"
          >
            <span className="text-blue-400">Spaceswala</span> <br />
            New Project Properties
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="text-lg font-semibold text-blue-50 drop-shadow-md"
          >
            Explore premium residential and commercial properties. <br />
            Discover your next dream home or business space with{" "}
            <span className="text-blue-400">Spaceswala</span>.
          </motion.p>
        </div>
      </section>

      {/* 🏗️ Projects Section */}
      <div className="max-w-7xl mx-auto py-12 px-4">
        {/* ✅ Filter Bar */}
        <ProjectFilterBar filters={filters} setFilters={setFilters} />

        {/* 🏡 Residential Projects */}
        {residentialProjects.length > 0 && (
          <>
            <h2 className="text-3xl font-semibold mb-8 text-gray-800 text-center">
              {getSectionTitle()} (Residential)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {residentialProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}

        {/* 🏢 Commercial Projects */}
        {commercialProjects.length > 0 && (
          <>
            <h2 className="text-3xl font-semibold mb-8 text-gray-800 text-center">
              {getSectionTitle()} (Commercial)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {commercialProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}

        {/* ❌ No Projects Found */}
        {residentialProjects.length === 0 && commercialProjects.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No {filters.status || "projects"} found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Projects;
