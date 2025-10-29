// src/components/projects/ProjectCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.id}`); // Navigate to ProjectDetail page
  };

  return (
    <div
      onClick={handleClick}
      className="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform duration-300 cursor-pointer hover:-translate-y-1 font-sans"
    >
      {/* Project Image */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-[32rem] md:h-[36rem] object-cover transform transition-transform duration-500 hover:scale-105"
      />

      {/* White Text Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-white p-5 text-black">
        <h3 className="text-2xl font-semibold mb-1">{project.title}</h3>
        <p className="text-sm font-normal">{project.location}</p>

        <div className="mt-2 space-y-1 text-sm">
          {project.status && (
            <p className="font-normal">
              Status: <span className="font-semibold">{project.status}</span>
            </p>
          )}
          {project.type && (
            <p className="font-normal">
              Type: <span className="font-semibold">{project.type}</span>
            </p>
          )}
          {project.bhk && (
            <p className="font-normal">
              BHK: <span className="font-semibold">{project.bhk}</span>
            </p>
          )}
          {project.city && (
            <p className="font-normal">
              City: <span className="font-semibold">{project.city}</span>
            </p>
          )}
          {project.budget && (
            <p className="font-normal">
              Budget: <span className="font-semibold">{project.budget}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
