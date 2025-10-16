import React from "react";
import { CheckCircle, Shield, Users, Building2, Star } from "lucide-react";
import { motion } from "framer-motion";

// Features
const features = [
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Trusted by Thousands",
    desc: "Over 25,000 satisfied clients rely on Spaceswala for verified and secure property transactions.",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Expert Team",
    desc: "A dedicated team of consultants and support staff ready to help you at every step.",
  },
  {
    icon: <Building2 className="w-7 h-7" />,
    title: "Verified Listings",
    desc: "Every property is verified by our in-house team for authenticity and legal clearance.",
  },
  {
    icon: <Star className="w-7 h-7" />,
    title: "Top Ratings",
    desc: "Consistent 4.8+ ratings across users for transparency and service quality.",
  },
];

// Stats
const stats = [
  { value: "25K+", label: "Happy Clients" },
  { value: "10K+", label: "Verified Properties" },
  { value: "500+", label: "Expert Agents" },
  { value: "4.8/5", label: "Average Rating" },
];

export default function CompanySection() {
  return (
    <section className="bg-white py-16 font-inter">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
            Why choose Spaceswala?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We simplify property buying, selling, and renting — with verified listings, experienced agents, transparent processes, and exceptional client support.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col gap-4 items-start bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-4 rounded-lg bg-white shadow text-blue-600">
                {f.icon}
              </div>
              <h4 className="text-lg font-semibold text-gray-900">{f.title}</h4>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Blue Stats Card + Buttons */}
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white/20 rounded-lg p-4 text-center flex flex-col items-center justify-center"
              >
                <div className="text-2xl md:text-3xl font-extrabold">{s.value}</div>
                <div className="text-xs md:text-sm opacity-90 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center md:justify-end mt-4 md:mt-0">
            <button className="px-6 py-3 rounded-full bg-white text-blue-600 font-medium shadow hover:bg-gray-100 transition duration-300">
              Get Started
            </button>
            <button className="px-6 py-3 rounded-full border border-white text-white font-medium hover:bg-white hover:text-blue-600 transition duration-300">
              Contact Sales
            </button>
          </div>
        </motion.div>

        {/* Testimonial / Review Section */}
        <motion.div
          className="rounded-xl p-6 bg-gray-50 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <img
              src="https://i.pravatar.cc/64?img=12"
              alt="avatar"
              className="w-12 h-12 rounded-full shadow"
            />
            <div>
              <div className="font-semibold text-gray-900">Sneha R.</div>
              <div className="text-xs text-gray-600">Homeowner</div>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-700 max-w-2xl">
            “The agent assigned was professional and very responsive — closing was quick and paperwork was handled end-to-end. Their team supported us throughout the process and ensured we had a seamless experience.”
          </p>
          <div className="flex gap-2 items-center">
            <Star className="w-5 h-5 text-yellow-400" />
            <div className="text-sm font-semibold">4.9 / 5</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
