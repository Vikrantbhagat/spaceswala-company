import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  Users,
  Lightbulb,
  Ruler,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";

const ArchitecturalDesign = () => {
  const navigate = useNavigate();

  const process = [
    {
      title: "Consultation & Briefing",
      description:
        "We understand your vision, requirements, and budget to create a comprehensive project brief.",
      Icon: Users,
    },
    {
      title: "Concept Development",
      description:
        "Our architects create initial concepts and spatial layouts tailored to your needs.",
      Icon: Lightbulb,
    },
    {
      title: "Design Development",
      description:
        "Detailed architectural drawings, 3D visualizations, and material selections.",
      Icon: Ruler,
    },
    {
      title: "Construction Documentation",
      description:
        "Comprehensive technical drawings and specifications for construction.",
      Icon: FileText,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* --- Introduction Section --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Text Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-5xl font-light text-gray-800 leading-tight">
                Where <span className="text-blue-600">Architecture</span> Meets
                Interior Excellence
              </h2>

              <p className="text-xl text-gray-600 leading-relaxed">
                At Spaceswala, we believe that great interiors begin with
                exceptional architecture. Our integrated approach ensures
                seamless coordination between structural design and interior
                aesthetics, creating spaces that are both beautiful and
                functional.
              </p>

              <div className="space-y-4">
                {[
                  "Complete architectural design and planning",
                  "Structural engineering coordination",
                  "3D modeling and visualization",
                  "Sustainable and eco-friendly designs",
                  "Seamless interior-architecture integration",
                  "Building compliance and regulations",
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-all duration-300">
                      <Check className="w-4 h-4 text-blue-600 group-hover:text-white" />
                    </div>
                    <span className="text-lg text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Images Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=400&fit=crop"
                    alt="Modern Architecture"
                    className="rounded-2xl shadow-2xl h-64 w-full object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500&h=300&fit=crop"
                    alt="Architectural Design"
                    className="rounded-2xl shadow-2xl h-48 w-full object-cover"
                  />
                </div>
                <div className="space-y-6 mt-12">
                  <img
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&h=300&fit=crop"
                    alt="Building Design"
                    className="rounded-2xl shadow-2xl h-48 w-full object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500&h=400&fit=crop"
                    alt="Structural Design"
                    className="rounded-2xl shadow-2xl h-64 w-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full opacity-20 z-0"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-300 rounded-full opacity-20 z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Process Section (Icons Centered) --- */}
      {/* BACKGROUND COLOR CHANGED HERE: bg-gray-50 -> bg-gray-100 */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-light text-gray-800 mb-6">
              Our Design Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured approach to transforming your vision into
              architectural reality, ensuring precision at every step.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const IconComponent = step.Icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group text-center h-full flex flex-col items-center">
                    
                    {/* Centered and Enlarged Icon */}
                    <div className="bg-blue-100 w-20 h-20 flex items-center justify-center rounded-full mb-6 group-hover:bg-blue-500 transition-all duration-300">
                      <IconComponent className="w-10 h-10 text-blue-600 group-hover:text-white transition-all duration-300" />
                    </div>

                    <h3 className="text-2xl font-semibold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArchitecturalDesign;