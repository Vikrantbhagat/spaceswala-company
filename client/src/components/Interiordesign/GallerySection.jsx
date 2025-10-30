import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- Animation Variants (💫 Image Only)
const transitionSettings = { type: "spring", stiffness: 60, damping: 15 };

const imageAnimation = {
  hidden: { opacity: 0, scale: 0.85, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: transitionSettings,
  },
};

const hoverScale = { scale: 1.03, transition: { duration: 0.3 } };

const designProjects = [
  {
    id: 1,
    title: "Compact Corner",
    description:
      "Smart storage solutions in a 1BHK apartment maximizing every inch of space.",
    image:
      "https://i.pinimg.com/736x/bf/7f/94/bf7f94e8f6de31acdd89530f040b9e93.jpg",
    tags: ["Small Space", "Minimalist"],
    duration: "4 weeks",
    area: "450 sq ft",
  },
  {
    id: 2,
    title: "Family Flow",
    description:
      "Open-plan living for a 3BHK with optimized family spaces and storage.",
    image:
      "https://i.pinimg.com/1200x/96/81/87/968187be31522522d93bd6dca9080dee.jpg",
    tags: ["Modern", "Family"],
    duration: "6 weeks",
    area: "1200 sq ft",
  },
  {
    id: 3,
    title: "Productive Hub",
    description:
      "Ergonomic home office setup with perfect lighting and organization.",
    image:
      "https://i.pinimg.com/1200x/98/d7/29/98d729b99de0faf62a7adbef134823b8.jpg",
    tags: ["Commercial", "Functional"],
    duration: "3 weeks",
    area: "200 sq ft",
  },
];

const GallerySection = () => {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <section className="py-16 md:py-24 bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ✨ Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-gray-900 mb-4">
            Featured <span className="text-orange-600 font-bold">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover how we've transformed spaces with innovative design
            solutions
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {["all", "Small Space", "Modern", "Commercial"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-orange-500 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow"
                }`}
              >
                {tab === "all" ? "All Projects" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* ✨ Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {designProjects.map((project) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={imageAnimation}
              whileHover={hoverScale}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500"
            >
              {/* 🖼️ Image Section (Animated) */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay with Button */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>

                {/* Duration Label */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold text-gray-800">
                    {project.duration}
                  </div>
                </div>
              </div>

              {/* 📝 Card Body (No Animation) */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {project.area}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-orange-100 text-orange-800 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
