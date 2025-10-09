// import React from "react";
// import { motion } from "framer-motion";
// import {
//   MapPin, Award, Users, Shield, CheckCircle2, TrendingUp, Building2, Target
// } from "lucide-react";

// // Realistic image URLs
// const heroBg = "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1600&q=80";
// const teamHero = "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg";
// const propertyImages = [
//   "https://i.pinimg.com/1200x/2d/41/15/2d411599949e508cdce0c4b5ffda56b7.jpg",
//   "https://i.pinimg.com/736x/a6/5d/80/a65d8043b0c11b750bfa884232523c49.jpg",
//   "https://i.pinimg.com/736x/3b/1e/d8/3b1ed86047f94e3439ac6769c4ffed77.jpg",
//   "https://i.pinimg.com/736x/fd/dd/89/fddd893a8eafa2c1cc9e9bce98141296.jpg",
// ];

// const AboutUs = () => {
//   const properties = [
//     { img: propertyImages[0], title: "Modern Luxury Villa", location: "Mumbai, India", type: "Residential" },
//     { img: propertyImages[1], title: "Corporate Tower", location: "New Delhi, India", type: "Commercial" },
//     { img: propertyImages[2], title: "Skyline Apartment", location: "Bangalore, India", type: "Residential" },
//     { img: propertyImages[3], title: "Executive Estate", location: "Pune, India", type: "Residential" },
//   ];

//   const valueData = [
//     { icon: <Shield className="w-8 h-8 text-white" />, title: "Integrity", desc: "We uphold the highest standards of ethics and transparency.", color: "bg-indigo-600" },
//     { icon: <Users className="w-8 h-8 text-white" />, title: "Customer Focus", desc: "Our clients’ satisfaction drives every decision we make.", color: "bg-yellow-500" },
//     { icon: <TrendingUp className="w-8 h-8 text-white" />, title: "Innovation", desc: "Driving the market forward with AI and predictive analytics.", color: "bg-blue-600" },
//   ];

//   return (
//     <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">

//       {/* Hero Section - Floating Text */}
//       <section
//         className="relative text-white py-32 md:py-48 overflow-hidden bg-cover bg-center"
//         style={{ backgroundImage: `url(${heroBg})` }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-blue-900/70" />
//         <div className="container mx-auto px-6 relative z-10 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ y: [0, -15, 0], opacity: 1 }} // Continuous floating
//             transition={{ duration: 4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
//             className="max-w-4xl mx-auto"
//           >
//             <motion.span
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               transition={{ duration: 0.5, delay: 0.2 }}
//               className="inline-block mb-6 px-6 py-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 rounded-full text-yellow-300 font-semibold text-sm uppercase tracking-wider shadow-md"
//             >
//               The Spaceswala Story
//             </motion.span>
//             <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
//               Building Trust in Real Estate
//               <span className="text-yellow-400 block mt-2">Through Innovation</span>
//             </h1>
//             <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
//               India's most trusted platform combining cutting-edge technology with deep market expertise to deliver unparalleled property solutions.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Team & Story Section */}
//       <section className="py-24 px-6 bg-white">
//         <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="relative p-4 bg-gray-100 rounded-3xl shadow-2xl">
//               <img
//                 src={teamHero}
//                 alt="Spaceswala Team"
//                 className="rounded-2xl w-full h-auto object-cover"
//                 style={{ aspectRatio: '4/3' }}
//               />
//             </div>
//           </motion.div>
//           <motion.div
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.7 }}
//           >
//             <span className="text-yellow-600 font-bold text-sm uppercase tracking-widest mb-3 block">Our Journey</span>
//             <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">Trusted Partnership Since 2018</h2>
//             <div className="space-y-5 text-lg text-gray-700 leading-relaxed">
//               <p>Founded in 2018, <strong>Spaceswala</strong> emerged from a vision to revolutionize India's real estate landscape by prioritizing transparency and technology.</p>
//               <p>Today, we leverage <strong>AI-powered analytics, blockchain verification, and predictive market intelligence</strong> to provide clients with data-driven insights.</p>
//               <p>Our commitment is proven: <strong>500+ successful transactions, 300+ satisfied clients, and a 98% client satisfaction rate</strong>.</p>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Mission, Vision & Values Section */}
//       <section className="py-24 px-6 bg-indigo-50">
//         <div className="container mx-auto max-w-7xl">
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-900">Our Foundation: Principles & Values</h2>
//             <p className="text-xl text-indigo-700 max-w-3xl mx-auto">The core beliefs and objectives that guide every transaction and decision.</p>
//           </motion.div>

//           <div className="grid lg:grid-cols-2 gap-12 mb-16">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true, margin: "-100px" }}
//               transition={{ duration: 0.5, delay: 0 }}
//               className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-indigo-600 h-full"
//             >
//               <div className="flex items-center mb-6">
//                 <Target className="w-8 h-8 text-indigo-600 mr-4" />
//                 <h3 className="text-3xl font-bold text-indigo-900">Our Mission</h3>
//               </div>
//               <p className="text-gray-700 leading-relaxed text-lg">
//                 To empower every individual with the <strong>tools, insights, and support</strong> needed to make confident, informed property decisions through seamless technology and expert guidance.
//               </p>
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true, margin: "-100px" }}
//               transition={{ duration: 0.5, delay: 0.2 }}
//               className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-yellow-500 h-full"
//             >
//               <div className="flex items-center mb-6">
//                 <Building2 className="w-8 h-8 text-yellow-600 mr-4" />
//                 <h3 className="text-3xl font-bold text-indigo-900">Our Vision</h3>
//               </div>
//               <p className="text-gray-700 leading-relaxed text-lg">
//                 To become India's <strong>most trusted and innovative</strong> real estate platform, setting new standards for transparency, efficiency, and client satisfaction across all property segments.
//               </p>
//             </motion.div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {valueData.map((item, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: idx * 0.2 }}
//                 className="bg-white rounded-2xl shadow-lg p-8 text-center group transition-transform duration-300 hover:scale-[1.03]"
//               >
//                 <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-5`}>
//                   {item.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold mb-3 text-indigo-900">{item.title}</h3>
//                 <p className="text-gray-600">{item.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Awards & Achievements Section */}
//       <section className="py-24 px-6 bg-gray-900 text-white">
//         <div className="container mx-auto max-w-7xl text-center">
//           <motion.h2
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//             className="text-4xl md:text-5xl font-extrabold mb-12 text-yellow-400"
//           >
//             Our Achievements
//           </motion.h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { icon: <Award className="w-10 h-10 text-yellow-400" />, value: "Best Startup", sub: "Real Estate India 2022" },
//               { icon: <Building2 className="w-10 h-10 text-yellow-400" />, value: "500+", sub: "Properties Sold" },
//               { icon: <Users className="w-10 h-10 text-yellow-400" />, value: "98%", sub: "Client Satisfaction Rate" },
//             ].map((item, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: idx * 0.2 }}
//                 className="bg-gray-800/50 rounded-2xl shadow-xl p-8 transition-colors duration-300 hover:bg-gray-700/50"
//               >
//                 <div className="flex justify-center items-center mb-4">{item.icon}</div>
//                 <h3 className="text-5xl font-extrabold mb-1 text-white">{item.value}</h3>
//                 <p className="text-yellow-300 font-semibold">{item.sub}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Properties Section */}
//       <section className="py-24 px-6 bg-white">
//         <div className="container mx-auto max-w-7xl">
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16"
//           >
//             <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3 block">Our Portfolio</span>
//             <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">Featured Premium Properties</h2>
//             <p className="text-xl text-gray-700 max-w-3xl mx-auto">Explore our curated selection of top-tier residential and commercial properties.</p>
//           </motion.div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {properties.map((property, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: idx * 0.1 }}
//                 className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
//               >
//                 <div className="aspect-[3/4] relative">
//                   <img
//                     src={property.img}
//                     alt={property.title}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
//                   <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                     <span className={`inline-block px-3 py-1 ${property.type === 'Residential' ? 'bg-yellow-400 text-gray-900' : 'bg-indigo-600 text-white'} rounded-full text-xs font-semibold mb-3`}>
//                       {property.type}
//                     </span>
//                     <h3 className="text-xl font-bold mb-1">{property.title}</h3>
//                     <p className="text-sm text-white/90 flex items-center">
//                       <MapPin className="w-4 h-4 mr-1 text-yellow-400" />
//                       {property.location}
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 px-6 bg-indigo-700">
//         <div className="container mx-auto max-w-4xl text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//           >
//             <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">
//               Ready to Partner with the Best?
//             </h2>
//             <p className="text-lg text-indigo-200 mb-8 max-w-2xl mx-auto">
//               Schedule a personalized consultation and let us help you find your next success story.
//             </p>
//             <a
//               href="#contact"
//               className="inline-flex items-center justify-center bg-yellow-400 text-gray-900 hover:bg-yellow-300 shadow-2xl text-lg px-8 py-3 rounded-full font-bold group transition-all duration-300 transform hover:scale-[1.05]"
//             >
//               Contact Our Experts
//               <MapPin className="ml-2 w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
//             </a>
//           </motion.div>
//         </div>
//       </section>

//     </main>
//   );
// };

// export default AboutUs;

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Award,
  Users,
  Shield,
  CheckCircle2,
  TrendingUp,
  Building2,
  Target,
} from "lucide-react";

// Realistic image URLs
const heroBg =
  "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1600&q=80";
const teamHero =
  "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg";
const propertyImages = [
  "https://i.pinimg.com/1200x/2d/41/15/2d411599949e508cdce0c4b5ffda56b7.jpg",
  "https://i.pinimg.com/736x/a6/5d/80/a65d8043b0c11b750bfa884232523c49.jpg",
  "https://i.pinimg.com/736x/3b/1e/d8/3b1ed86047f94e3439ac6769c4ffed77.jpg",
  "https://i.pinimg.com/736x/fd/dd/89/fddd893a8eafa2c1cc9e9bce98141296.jpg",
];

const AboutUs = () => {
  const properties = [
    {
      img: propertyImages[0],
      title: "Modern Luxury Villa",
      location: "Mumbai, India",
      type: "Residential",
    },
    {
      img: propertyImages[1],
      title: "Corporate Tower",
      location: "New Delhi, India",
      type: "Commercial",
    },
    {
      img: propertyImages[2],
      title: "Skyline Apartment",
      location: "Bangalore, India",
      type: "Residential",
    },
    {
      img: propertyImages[3],
      title: "Executive Estate",
      location: "Pune, India",
      type: "Residential",
    },
  ];

  const valueData = [
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: "Integrity",
      desc: "We uphold the highest standards of ethics and transparency.",
      color: "bg-indigo-600",
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: "Customer Focus",
      desc: "Our clients' satisfaction drives every decision we make.",
      color: "bg-yellow-500",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      title: "Innovation",
      desc: "Driving the market forward with AI and predictive analytics.",
      color: "bg-blue-600",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 font-inter">
      {" "}
      {/* Changed to font-inter */}
      {/* Hero Section - Floating Text */}
      <section
        className="relative text-white py-32 md:py-48 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-blue-900/70" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ y: [0, -15, 0], opacity: 1 }} // Continuous floating
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
            }}
            className="max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6 px-6 py-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 rounded-full text-yellow-300 font-semibold text-sm uppercase tracking-wider shadow-md font-inter" /* Added font-inter */
            >
              The Spaceswala Story
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg font-inter">
              {" "}
              {/* Added font-inter */}
              Building Trust in Real Estate
              <span className="text-yellow-400 block mt-2">
                Through Innovation
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light font-inter">
              {" "}
              {/* Added font-inter */}
              India's most trusted platform combining cutting-edge technology
              with deep market expertise to deliver unparalleled property
              solutions.
            </p>
          </motion.div>
        </div>
      </section>
      {/* Team & Story Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative p-4 bg-gray-100 rounded-3xl shadow-2xl">
              <img
                src={teamHero}
                alt="Spaceswala Team"
                className="rounded-2xl w-full h-auto object-cover"
                style={{ aspectRatio: "4/3" }}
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-yellow-600 font-bold text-sm uppercase tracking-widest mb-3 block font-inter">
              {" "}
              {/* Added font-inter */}
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 font-inter">
              {" "}
              {/* Added font-inter */}
              Trusted Partnership Since 2018
            </h2>
            <div className="space-y-5 text-lg text-gray-700 leading-relaxed font-inter">
              {" "}
              {/* Added font-inter */}
              <p>
                Founded in 2018,{" "}
                <strong className="font-semibold">Spaceswala</strong> emerged
                from a vision to revolutionize India's real estate landscape by
                prioritizing transparency and technology.
              </p>
              <p>
                Today, we leverage{" "}
                <strong className="font-semibold">
                  AI-powered analytics, blockchain verification, and predictive
                  market intelligence
                </strong>{" "}
                to provide clients with data-driven insights.
              </p>
              <p>
                Our commitment is proven:{" "}
                <strong className="font-semibold">
                  500+ successful transactions, 300+ satisfied clients, and a
                  98% client satisfaction rate
                </strong>
                .
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Mission, Vision & Values Section */}
      <section className="py-24 px-6 bg-indigo-50">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-900 font-inter">
              {" "}
              {/* Added font-inter */}
              Our Foundation: Principles & Values
            </h2>
            <p className="text-xl text-indigo-700 max-w-3xl mx-auto font-inter">
              {" "}
              {/* Added font-inter */}
              The core beliefs and objectives that guide every transaction and
              decision.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-indigo-600 h-full"
            >
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-indigo-600 mr-4" />
                <h3 className="text-3xl font-bold text-indigo-900 font-inter">
                  {" "}
                  {/* Added font-inter */}
                  Our Mission
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg font-inter">
                {" "}
                {/* Added font-inter */}
                To empower every individual with the{" "}
                <strong className="font-semibold">
                  tools, insights, and support
                </strong>{" "}
                needed to make confident, informed property decisions through
                seamless technology and expert guidance.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-yellow-500 h-full"
            >
              <div className="flex items-center mb-6">
                <Building2 className="w-8 h-8 text-yellow-600 mr-4" />
                <h3 className="text-3xl font-bold text-indigo-900 font-inter">
                  {" "}
                  {/* Added font-inter */}
                  Our Vision
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg font-inter">
                {" "}
                {/* Added font-inter */}
                To become India's{" "}
                <strong className="font-semibold">
                  most trusted and innovative
                </strong>{" "}
                real estate platform, setting new standards for transparency,
                efficiency, and client satisfaction across all property
                segments.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {valueData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8 text-center group transition-transform duration-300 hover:scale-[1.03]"
              >
                <div
                  className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-5`}
                >
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-indigo-900 font-inter">
                  {" "}
                  {/* Added font-inter */}
                  {item.title}
                </h3>
                <p className="text-gray-600 font-inter">
                  {" "}
                  {/* Added font-inter */}
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Awards & Achievements Section */}
      <section className="py-24 px-6 bg-gray-900 text-white">
        <div className="container mx-auto max-w-7xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold mb-12 text-yellow-400 font-inter" /* Added font-inter */
          >
            Our Achievements
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-10 h-10 text-yellow-400" />,
                value: "Best Startup",
                sub: "Real Estate India 2022",
              },
              {
                icon: <Building2 className="w-10 h-10 text-yellow-400" />,
                value: "500+",
                sub: "Properties Sold",
              },
              {
                icon: <Users className="w-10 h-10 text-yellow-400" />,
                value: "98%",
                sub: "Client Satisfaction Rate",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="bg-gray-800/50 rounded-2xl shadow-xl p-8 transition-colors duration-300 hover:bg-gray-700/50"
              >
                <div className="flex justify-center items-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-5xl font-extrabold mb-1 text-white font-inter">
                  {" "}
                  {/* Added font-inter */}
                  {item.value}
                </h3>
                <p className="text-yellow-300 font-semibold font-inter">
                  {" "}
                  {/* Added font-inter */}
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Properties Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3 block font-inter">
              {" "}
              {/* Added font-inter */}
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 font-inter">
              {" "}
              {/* Added font-inter */}
              Featured Premium Properties
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-inter">
              {" "}
              {/* Added font-inter */}
              Explore our curated selection of top-tier residential and
              commercial properties.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="aspect-[3/4] relative">
                  <img
                    src={property.img}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span
                      className={`inline-block px-3 py-1 ${
                        property.type === "Residential"
                          ? "bg-yellow-400 text-gray-900"
                          : "bg-indigo-600 text-white"
                      } rounded-full text-xs font-semibold mb-3 font-inter`}
                    >
                      {" "}
                      {/* Added font-inter */}
                      {property.type}
                    </span>
                    <h3 className="text-xl font-bold mb-1 font-inter">
                      {" "}
                      {/* Added font-inter */}
                      {property.title}
                    </h3>
                    <p className="text-sm text-white/90 flex items-center font-inter">
                      {" "}
                      {/* Added font-inter */}
                      <MapPin className="w-4 h-4 mr-1 text-yellow-400" />
                      {property.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 px-6 bg-indigo-700">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white font-inter">
              {" "}
              {/* Added font-inter */}
              Ready to Partner with the Best?
            </h2>
            <p className="text-lg text-indigo-200 mb-8 max-w-2xl mx-auto font-inter">
              {" "}
              {/* Added font-inter */}
              Schedule a personalized consultation and let us help you find your
              next success story.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-yellow-400 text-gray-900 hover:bg-yellow-300 shadow-2xl text-lg px-8 py-3 rounded-full font-bold group transition-all duration-300 transform hover:scale-[1.05] font-inter" /* Added font-inter */
            >
              Contact Our Experts
              <MapPin className="ml-2 w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;
