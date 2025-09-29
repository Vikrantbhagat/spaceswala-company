import React, { useRef, useState } from "react";
import Homesidebar from "./Homesidebar";
import SearchBar from "../SearchBar";
import Homefeature from "../Homesection/HomeFeature";
import { TypographyP, TypographyH4, TypographyMuted } from "../custom/Typography";
import { Dice6, User, Grid, Box } from "lucide-react";

const heroBackgrounds = {
  buy: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
  rent: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
  sell: "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
};

const statsData = [
  { icon: <Dice6 size={28} />, value: "15K+", label: "Properties Listed" },
  { icon: <User size={28} />, value: "10K+", label: "Happy Customers" },
  { icon: <Grid size={28} />, value: "500+", label: "Cities Covered" },
  { icon: <Box size={28} />, value: "250+", label: "Home Work" },
];

const features = [
  { title: "Verified Listings", description: "All properties are verified by our team for complete transparency.", color: "bg-blue-600", icon: "🏠" },
  { title: "Instant Support", description: "Get 24/7 assistance for queries and property guidance.", color: "bg-green-600", icon: "💬" },
  { title: "Easy Documentation", description: "Hassle-free property documentation and registration support.", color: "bg-purple-600", icon: "📄" },
  { title: "Trusted Agents", description: "Work with certified and trusted real estate agents.", color: "bg-yellow-500", icon: "👨‍💼" },
];

const HomePage = () => {
  const [selectedType, setSelectedType] = useState("buy");

  // Sidebar refs
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const propertiesRef = useRef(null);
  const innovativeRef = useRef(null);
  const contactRef = useRef(null);

  const sections = [
    { id: "hero", name: "Hero", ref: heroRef },
    { id: "stats", name: "Stats", ref: statsRef },
    { id: "features", name: "Features", ref: featuresRef },
    { id: "properties", name: "Properties", ref: propertiesRef },
    { id: "innovative", name: "Innovative", ref: innovativeRef },
    { id: "contact", name: "Contact", ref: contactRef },
  ];

  const scrollToSection = (ref) => {
    if (ref?.current) {
      const topOffset = ref.current.offsetTop; 
      window.scrollTo({
        top: topOffset - 20, // Add slight offset if needed
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <Homesidebar sections={sections} scrollToSection={scrollToSection} />

      {/* Main Content */}
      <main className="flex-1 space-y-24 p-8">
        {/* Hero Section */}
        <section
          ref={heroRef}
          className="relative w-full min-h-screen flex flex-col items-center justify-center text-center bg-cover bg-center rounded-2xl shadow-lg scroll-mt-20"
          style={{ backgroundImage: `url(${heroBackgrounds[selectedType]})` }}
        >
          <div className="absolute inset-0 bg-black/50 rounded-2xl" />
          <div className="relative z-10 px-6 sm:px-12 flex flex-col items-center">
            <h1 className="text-white text-5xl font-bold mb-4">Find Your <span className="text-blue-500">Perfect Home</span></h1>
            <TypographyP className="text-white text-lg sm:text-xl max-w-2xl mb-8">
              Discover properties for buying, renting, or selling across India.
            </TypographyP>

            <div className="flex gap-4 mb-8">
              {["buy", "rent", "sell"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-6 py-3 rounded-2xl font-semibold transition ${
                    selectedType === type ? "bg-blue-600 text-white" : "bg-white/20 text-white hover:bg-white/40"
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <div className="w-full max-w-2xl">
              <SearchBar placeholder="Find your properties..." />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section
          ref={statsRef}
          className="w-full bg-gray-50 py-16 flex flex-col items-center rounded-2xl shadow-lg scroll-mt-20"
        >
          <div className="max-w-7xl w-full grid grid-cols-2 sm:grid-cols-4 gap-6">
            {statsData.map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 flex flex-col items-center text-gray-800 shadow hover:shadow-lg transition-transform hover:scale-105">
                <div className="mb-2 text-blue-600">{item.icon}</div>
                <TypographyH4 className="text-xl font-semibold">{item.value}</TypographyH4>
                <TypographyMuted className="text-sm">{item.label}</TypographyMuted>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section
          ref={featuresRef}
          className="w-full scroll-mt-20"
        >
          <Homefeature />
        </section>

        {/* Properties Section */}
        <section
          ref={propertiesRef}
          className="min-h-screen bg-white p-10 rounded-2xl shadow-lg scroll-mt-20"
        >
          <h2 className="text-3xl font-bold mb-6">Properties</h2>
          <p>Explore plots, row houses, and apartments tailored to your needs.</p>
        </section>

        {/* Innovative Features Section */}
        <section
          ref={innovativeRef}
          className="w-full bg-gray-100 py-16 rounded-2xl shadow-lg scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12 text-center">Why Choose Spaceswala</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow hover:shadow-2xl transition-transform hover:-translate-y-2 cursor-pointer">
                  <div className={`text-5xl mb-4 rounded-full w-16 h-16 flex items-center justify-center text-white ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <TypographyP className="text-gray-600">{feature.description}</TypographyP>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          ref={contactRef}
          className="min-h-screen bg-white p-10 rounded-2xl shadow-lg scroll-mt-20"
        >
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full border p-3 rounded" />
            <input type="email" placeholder="Your Email" className="w-full border p-3 rounded" />
            <textarea placeholder="Message" className="w-full border p-3 rounded h-32"></textarea>
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">Send Message</button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
