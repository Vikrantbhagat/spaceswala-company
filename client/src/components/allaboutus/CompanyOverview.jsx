import React from "react";
import { motion } from "framer-motion";
import { Shield, Users, Building2, Star, Quote, ExternalLink } from "lucide-react";

// Helper component for displaying star ratings
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
        fill={i < rating ? 'currentColor' : 'none'}
      />
    );
  }
  return <div className="flex justify-center space-x-0.5 mb-3">{stars}</div>;
};

const ModernCompanyOverview = () => {
  // Existing Feature Data (Company Overview Details)
  const features = [
    {
      title: "Trusted by Thousands",
      desc: "Over 25,000 satisfied clients rely on us for secure property transactions.",
      icon: <Shield className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Expert Agents",
      desc: "Our experienced agents guide you through buying, selling, or renting properties.",
      icon: <Users className="w-10 h-10 text-green-500" />,
    },
    {
      title: "Wide Property Listings",
      desc: "Explore residential, commercial, and rental properties across major cities.",
      icon: <Building2 className="w-10 h-10 text-purple-600" />,
    },
    {
      title: "Client Satisfaction",
      desc: "We prioritize a smooth, transparent experience for all our clients.",
      icon: <Star className="w-10 h-10 text-yellow-500" />,
    },
  ];

  // Testimonial Data
  const testimonials = [
    {
      name: "Anya Sharma",
      feedback: "The agent was incredibly knowledgeable and helped us find our dream home faster than expected. Truly professional service and great communication.",
      rating: 5,
    },
    {
      name: "Ravi Kumar, CEO",
      feedback: "Spaceswala handled the sale of our commercial property portfolio flawlessly. Their secure, transparent transaction process is truly unmatched.",
      rating: 5,
    },
    {
      name: "Priya Singh",
      feedback: "Excellent support throughout the entire rental process. Highly recommend them for their wide property selection and commitment to customer satisfaction.",
      rating: 4,
    },
  ];

  // UPDATED Partner Data with official Logo URLs
  const partners = [
    { 
      name: "U-Tech Software Solutions Pune", 
      url: "https://usystem.software/",
      // Official Logo URL
      logoUrl: "https://usystem.software/logo.png"
    },
    { 
      name: "FinancesBazar.com", 
      url: "https://financesbazar.com/",
      // Official Logo URL
      logoUrl: "https://financesbazar.com/logo.png"
    },
  ];

  // --- HERO ANIMATION VARIANTS ---
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };
  // --- END HERO ANIMATION VARIANTS ---

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        {/* Animated Background Image Container (Parallax Effect) */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            // FIX: Simplified the Unsplash URL to improve reliability and ensure the image loads
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&auto=format&fit=crop&w=1920')`,
          }}
          initial={{ y: -50 }} // Start slightly higher
          animate={{ y: 0 }} // Animate down to simulate parallax motion
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Background is now fully visible without the blue overlay */}
        </motion.div>

        {/* Content Layer with Staggered Entrance */}
        <motion.div
          className="relative z-10 h-full flex flex-col justify-center items-center text-white p-6 md:p-12 text-center  bg-opacity-30" // Added slight dark overlay for text contrast
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Title */}
          <motion.h1
            variants={heroItemVariants}
            // UPDATED: font-extrabold changed to font-semibold
            className="text-4xl md:text-6xl font-semibold leading-tight drop-shadow-xl"
          >
            Welcome to Spaceswala
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={heroItemVariants}
            className="mt-4 text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-lg"
          >
            Your trusted partner in modern real estate solutions.
          </motion.p>

          {/* CTA Button */}
          {/* <motion.button
            variants={heroItemVariants}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)" }}
            // UPDATED: font-bold changed to font-semibold
            className="mt-10 px-10 py-4 bg-amber-400 text-blue-900 font-semibold rounded-full shadow-lg transition-all"
          >
            Explore Properties 🏡
          </motion.button> */}
        </motion.div>
      </section>
      {/* End Hero Section */}

      {/* About Us Section */}
      <section className="py-20 px-6 md:px-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-6"
        >
          Company Overview
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal"
        >
          Spaceswala was founded with the mission to revolutionize real estate by making property transactions
          seamless, secure, and transparent. Our team specializes in buying, selling, and renting properties
          across residential and commercial sectors.
        </motion.p>
      </section>

      {/* Features / Company Overview Details Section */}
      <section className="py-20 px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-12 text-center"
        >
          Key Company Pillars (Overview Details)
        </motion.h2>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow flex flex-col items-center text-center border border-gray-100"
            >
              <div className="mb-4">{feature.icon}</div>
              {/* UPDATED: font-bold changed to font-semibold */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 font-normal">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements / Milestones */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl mx-6 md:mx-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-10"
        >
          Our Achievements
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform">
            {/* UPDATED: font-bold changed to font-semibold */}
            <h3 className="text-3xl font-semibold text-blue-600">25k+</h3>
            <p className="text-gray-600 mt-2 font-normal">Happy Clients</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform">
            {/* UPDATED: font-bold changed to font-semibold */}
            <h3 className="text-3xl font-semibold text-green-500">500+</h3>
            <p className="text-gray-600 mt-2 font-normal">Properties Sold</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform">
            {/* UPDATED: font-bold changed to font-semibold */}
            <h3 className="text-3xl font-semibold text-purple-500">10+</h3>
            <p className="text-gray-600 mt-2 font-normal">Years in Business</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition-transform">
            {/* UPDATED: font-bold changed to font-semibold */}
            <h3 className="text-3xl font-semibold text-yellow-400">15+</h3>
            <p className="text-gray-600 mt-2 font-normal">Awards Won</p>
          </div>
        </motion.div>
      </section>

      {/* Testimonials / Client Feedback Section */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-12 text-center"
        >
          What Our Clients Say
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-gray-50 p-6 rounded-2xl shadow-md border-t-4 border-amber-400 flex flex-col items-center text-center h-full"
            >
              <Quote className="w-8 h-8 text-amber-400 mb-4" />
              <p className="italic text-gray-700 mb-4 flex-grow font-normal">"{testimonial.feedback}"</p>
              <StarRating rating={testimonial.rating} />
              {/* font-semibold kept for emphasis */}
              <p className="font-semibold text-gray-900 mt-auto">- {testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* UPDATED Partners Section with Links and Logo Placeholders */}
      <section className="py-16 px-6 md:px-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-10"
        >
          Our Trusted Partners
        </motion.h2>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-16">
          {partners.map((partner, index) => (
            <motion.a
              key={index}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.3 }}
              className="p-8 bg-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all w-full max-w-xs md:w-auto flex flex-col items-center group cursor-pointer border-2 border-transparent hover:border-blue-500"
            >
              <div className="flex justify-center mb-4 transition-transform group-hover:scale-110">
                {/* Image element now uses the provided logo URLs */}
                <img 
                    src={partner.logoUrl} 
                    alt={`${partner.name} Logo`} 
                    className="w-20 h-20 object-contain rounded-lg"
                    // Fallback to a basic placeholder image if the URL fails to load
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/80x80/cccccc/333333?text=Logo"; }}
                />
              </div>
              {/* UPDATED: font-bold changed to font-semibold */}
              <p className="text-xl font-semibold text-gray-700 group-hover:text-blue-700 transition-colors mb-2">
                {partner.name}
              </p>
              <div className="flex items-center text-sm text-blue-500 opacity-80 group-hover:opacity-100 font-normal">
                Visit Site <ExternalLink className="w-3 h-3 ml-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // UPDATED: font-bold changed to font-semibold
          className="text-3xl md:text-4xl font-semibold mb-6"
        >
          Ready to find your dream property?
        </motion.h2>
        {/* <motion.button
          whileHover={{ scale: 1.05 }}
          // UPDATED: font-semibold kept for CTA
          className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all"
        >
          Contact Us Today
        </motion.button> */}
      </section>
    </div>
  );
};

export default ModernCompanyOverview;
