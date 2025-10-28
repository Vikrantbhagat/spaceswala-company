import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  MapPin,
  Award,
  Users,
  Shield,
  TrendingUp,
  Building2,
  Target,
} from "lucide-react";

const heroBg =
  "https://i.pinimg.com/1200x/7e/c2/89/7ec2892ef5f1e0d7c147d08404c8eccb.jpg";
const teamHero =
  "https://i.pinimg.com/736x/bb/03/f3/bb03f35f3b41bd23cc0e9bd64297cb6f.jpg";
const shareImage =
  "https://i.pinimg.com/1200x/2d/41/15/2d411599949e508cdce0c4b5ffda56b7.jpg"; // 👈 thumbnail for About page

const AboutUs = () => {
  const properties = [
    {
      img: "https://i.pinimg.com/1200x/2d/41/15/2d411599949e508cdce0c4b5ffda56b7.jpg",
      title: "Modern Luxury Villa",
      location: "Mumbai, India",
      type: "Residential",
    },
    {
      img: "https://i.pinimg.com/736x/a6/5d/80/a65d8043b0c11b750bfa884232523c49.jpg",
      title: "Corporate Tower",
      location: "New Delhi, India",
      type: "Commercial",
    },
    {
      img: "https://i.pinimg.com/736x/3b/1e/d8/3b1ed86047f94e3439ac6769c4ffed77.jpg",
      title: "Skyline Apartment",
      location: "Bangalore, India",
      type: "Residential",
    },
    {
      img: "https://i.pinimg.com/736x/fd/dd/89/fddd893a8eafa2c1cc9e9bce98141296.jpg",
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
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans tracking-wide leading-relaxed">
      {/* ✅ SEO & Social Meta Tags */}
      <Helmet>
        <title>About Us | Spaceswala</title>
        <meta
          name="description"
          content="Discover Spaceswala's journey since 2018 — revolutionizing real estate with AI, transparency, and trust."
        />
        <meta name="keywords" content="About Spaceswala, Real Estate India, Company Info, Real Estate Platform" />

        {/* --- Open Graph Meta Tags --- */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Spaceswala | Building Trust in Real Estate" />
        <meta
          property="og:description"
          content="Learn about Spaceswala's mission, vision, and achievements — transforming India's property market through innovation."
        />
        <meta property="og:image" content={shareImage} />
        <meta property="og:url" content="https://usystem.solutions/images/about-thumbnail.png" /> {/* 👈 update to your actual about page URL */}
        <meta property="og:site_name" content="Spaceswala" />

        {/* --- Twitter Card Meta --- */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Spaceswala | Building Trust in Real Estate" />
        <meta
          name="twitter:description"
          content="Explore our story, values, and milestones — Spaceswala is redefining real estate transparency in India."
        />
        <meta name="twitter:image" content={shareImage} />
      </Helmet>

      {/* --- Hero Section --- */}
      <section
        className="relative text-white py-32 md:py-48 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-blue-200/30" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ y: [0, -15, 0], opacity: 1 }}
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
              className="inline-block mb-6 px-6 py-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 rounded-full text-yellow-300 font-medium text-sm uppercase tracking-widest shadow-md"
            >
              The Spaceswala Story
            </motion.span>
            <h1 className="text-5xl md:text-5xl font-light mb-6 leading-tight tracking-wider drop-shadow-lg">
              Building Trust in Real Estate
              <span className="text-yellow-400 block mt-2 font-normal">
                Through Innovation
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed tracking-wide">
              India's most trusted platform combining cutting-edge technology
              with deep market expertise to deliver unparalleled property
              solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- Rest of your About Us sections remain the same --- */}
      {/* ✅ Keep all your other code (Team, Mission, Properties, CTA, etc.) below here */}
    </main>
  );
};

export default AboutUs;
