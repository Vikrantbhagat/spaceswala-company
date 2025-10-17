// src/components/projects/Projects.jsx
import React, { useState } from "react";
import projectsData from "./ProjectsData";
import ProjectCard from "./ProjectCard";
import ProjectFilterBar from "./ProjectFilterBar";

const Projects = () => {
  const [filters, setFilters] = useState({
    search: "",
    residential: "Residential", // default to show Residential projects first
    city: "",
    type: "",
    status: "",
    budget: "",
  });

  // Filter projects based on selected filters
  const filteredProjects = projectsData.filter((project) => {
    if (filters.search && !project.title.toLowerCase().includes(filters.search.toLowerCase()))
      return false;
    if (filters.residential && project.category !== filters.residential) return false;
    if (filters.city && project.city !== filters.city) return false;
    if (filters.type && project.type !== filters.type) return false;
    if (filters.status && project.status !== filters.status) return false;
    if (filters.budget && project.budget !== filters.budget) return false;

    return true;
  });

  // Separate Residential and Commercial projects
  const residentialProjects = filteredProjects.filter(p => p.category === "Residential");
  const commercialProjects = filteredProjects.filter(p => p.category === "Commercial");

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 font-sans">
      {/* Filter Section */}
      <ProjectFilterBar filters={filters} setFilters={setFilters} />

      {/* Residential Projects */}
      {residentialProjects.length > 0 && (
        <>
          <h2 className="text-3xl font-semibold mb-8 text-gray-800 text-center">Residential Homes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {residentialProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      )}

      {/* Commercial Projects */}
      {commercialProjects.length > 0 && (
        <>
          <h2 className="text-3xl font-semibold mb-8 text-gray-800 text-center">Explore Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {commercialProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      )}

      {/* No Projects Found */}
      {residentialProjects.length === 0 && commercialProjects.length === 0 && (
        <p className="col-span-full text-center text-gray-500">No projects found.</p>
      )}
    </div>
  );
};

export default Projects;
