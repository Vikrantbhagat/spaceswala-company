import React from 'react';
import { motion } from 'framer-motion';

// --- Icon Component (Inlined SVG for self-containment) ---
// Keeping the icon component structure in case future updates require icons.
const LinkedInIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition duration-300"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- Leadership Team Data (Updated with new names) ---
const leadershipTeam = [
  {
    name: "Rajesh Umbarkar",
    position: "Founder & Chief Executive Officer",
    // Placeholder adjusted for light background readability
    image: "https://placehold.co/400x400/e5e7eb/374151?text=Rajesh", 
    bio: "Visionary leader with over 15 years in proptech innovation, focusing on sustainable and community-centric real estate development and growth strategy.",
    linkedin: "https://www.linkedin.com/in/rajeshumbarkar",
  },
  {
    name: "Pornima Umbarkar",
    position: "Chief Operating Officer",
    // Placeholder adjusted for light background readability
    image: "https://placehold.co/400x400/e5e7eb/374151?text=Pornima", 
    bio: "Pornima oversees daily operations, streamlining processes for maximum efficiency and ensuring an exceptional, consistent customer experience across all touchpoints.",
    linkedin: "https://www.linkedin.com/in/pornimaumbarkar",
  },
  {
    name: "Rajesh Umbarkar",
    position: "Chief Technology Officer",
    // Placeholder adjusted for light background readability
    image: "https://placehold.co/400x400/e5e7eb/374151?text=Rajesh", 
    bio: "Rajesh drives the technology roadmap, leading the development of cutting-edge AI and data solutions to revolutionize property search and management.",
    linkedin: "https://www.linkedin.com/in/rajeshumbarkar",
  },
  {
    name: "Pornima Umbarkar",
    position: "VP of Global Marketing",
    // Placeholder adjusted for light background readability
    image: "https://placehold.co/400x400/e5e7eb/374151?text=Pornima", 
    bio: "Pornima leads global branding, digital strategy, and market expansion, leveraging performance marketing to significantly grow our regional presence and reach.",
    linkedin: "https://www.linkedin.com/in/pornimaumbarkar",
  },
];

// --- Team Member Card Component ---
const TeamMemberCard = ({ member, index }) => {
  // Enhanced Animation variants for a smoother, more pronounced staggered load-in
  const cardVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { 
        duration: 0.7, 
        delay: index * 0.15, 
        ease: [0.2, 0.6, 0.4, 1] 
      } 
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      // Updated card background, border, and hover shadow for LIGHT MODE
      className="group bg-white rounded-2xl p-8 flex flex-col items-center text-center border border-gray-200 
                 shadow-xl transition-all duration-500 transform 
                 hover:-translate-y-3 hover:shadow-2xl hover:shadow-teal-300/70 cursor-pointer"
      // Removed dark inner shadow, relying on outer shadow now
    >
      <div className="relative mb-5">
        {/* Profile Image with subtle border and shadow (updated ring color to TEAL) */}
        <img
          src={member.image}
          alt={member.name}
          className="w-36 h-36 rounded-full object-cover ring-4 ring-teal-500/30 shadow-md transition-transform duration-500 group-hover:scale-105 group-hover:ring-teal-400"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/e5e7eb/374151?text=Profile" }}
        />
      </div>
      
      {/* Updated text color to dark gray, TEAL on hover */}
      <h3 className="text-2xl font-semibold text-gray-900 mb-1 transition-colors duration-300 group-hover:text-teal-600">
        {member.name}
      </h3>
      {/* Updated position color to TEAL and font weight to normal */}
      <p className="text-teal-600 font-normal mb-3 tracking-wide text-sm">
        {member.position}
      </p>
      
      {/* Updated bio text color to GRAY-600 for readability */}
      <p className="text-gray-600 text-sm leading-relaxed mb-0">
        {member.bio}
      </p>

      {/* Removed LinkedIn Link Button here */}
      
    </motion.div>
  );
};

// --- Main App Component ---
const App = () => {
  return (
    // Updated overall background to a light gray and font family to font-sans
    <div className="bg-gray-50 font-sans min-h-screen">
      
      {/* Header Section with Image Background and Dark Overlay 
        The outer div sets the background image properties.
      */}
      <div 
        className="relative bg-cover bg-center"
        // --- UPDATED IMAGE URL HERE ---
        style={{ backgroundImage: "url('https://i.pinimg.com/1200x/f4/c2/d6/f4c2d6ad6b9fcde1e1e7aefbaccc7fc0.jpg')" }}
      >
        {/* Semi-transparent Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-[2px]"></div>

        {/* Content Container - must be relative to stack above the overlay */}
        {/* HEIGHT INCREASED: pt-36 -> pt-48 and pb-24 -> pb-32 */}
        <div className="relative pt-48 pb-32 border-b border-teal-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            {/* TEXT COLORS CHANGED TO WHITE/LIGHT ACCENTS */}
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              // Accent color changed to light teal for contrast
              className="text-sm font-semibold text-teal-300 uppercase tracking-widest"
            >
              MEET OUR LEADERS
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.6, 0.4, 1] }}
              // Text color changed to white and font weight changed to font-semibold
              className="text-5xl font-semibold text-white mt-2 sm:text-6xl"
            >
              The Visionaries Driving Our Success
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.2, 0.6, 0.4, 1] }}
              // Text color changed to light gray
              className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Our leadership team combines decades of industry experience with a passion for innovation, guiding our mission to redefine the future of real estate.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Team Grid Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {leadershipTeam.map((member, index) => (
            <TeamMemberCard key={member.name + index} member={member} index={index} />
          ))}
        </div>
      </div>
      
      {/* Call to Action Footer */}
      <div className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Text color is dark gray and font weight changed to font-semibold */}
            <h2 className="text-3xl font-semibold text-gray-900 mb-3">
                Join Our Journey
            </h2>
            {/* Text color is standard gray */}
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Interested in learning more about our company culture or current openings? We're always looking for dedicated talent to join our team.
            </p>
            {/* <motion.button
                // Button colors remain teal/white and font weight remains font-semibold
                whileHover={{ scale: 1.07, boxShadow: "0 0 30px rgba(20, 184, 166, 0.8)" }} 
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-teal-600 text-white text-lg font-semibold rounded-full shadow-xl shadow-teal-600/50 hover:bg-teal-500 transition duration-300 transform"
            >
                View Careers
            </motion.button> */}
        </div>
      </div>
    </div>
  );
};

export default App;
