import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// --- Image imports ---
import sitetakeImg from "../../../assets/images/sitetech.jpg";
import property1 from "../../../assets/images/cityslot.jpg";
import property2 from "../../../assets/images/topproject.jpg";
import property3 from "../../../assets/images/featured-dev1.jpg";

import DeveloperPlans from "./Developerplans";
import Contentproduct from "./Contentproduct";

// --- Slider Arrow Components ---
const ArrowButton = ({ direction, onClick }) => (
  <button
    onClick={onClick}
    className={`absolute top-1/2 ${
      direction === "next" ? "right-4" : "left-4"
    } transform -translate-y-1/2 bg-white text-indigo-600 p-2 rounded-full shadow-lg hover:bg-indigo-50 transition`}
  >
    {direction === "next" ? (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
      </svg>
    ) : (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
      </svg>
    )}
  </button>
);

export default function Developer() {
  const [activeTab, setActiveTab] = useState("content"); // "content" or "developer"

  const creativeProperties = [
    { title: "Luxury Apartment in Mumbai", img: property1, location: "Mumbai, India" },
    { title: "Premium Villas in Bangalore", img: property2, location: "Bangalore, India" },
    { title: "Top Commercial Space in Chennai", img: property3, location: "Chennai, India" },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
    nextArrow: <ArrowButton direction="next" />,
    prevArrow: <ArrowButton direction="prev" />,
  };

  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section
        className="relative h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${sitetakeImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/0"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            Showcase Your Properties. Reach Genuine Buyers.
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-6">
            Partner with Spaceswala to present your real estate projects with stunning visual appeal.
          </p>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
            Get Started Today
          </button>
        </div>
      </section>

      {/* Hero Buttons to switch tabs */}
      <div className="max-w-6xl mx-auto text-center py-12 flex justify-center gap-4">
        <button
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            activeTab === "content" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("content")}
        >
          Content Products
        </button>
        <button
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            activeTab === "developer" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("developer")}
        >
          Developer Plans
        </button>
      </div>

      {/* Featured Properties Slider */}
      {/* <section className="px-6 md:px-12 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Featured Properties</h2>
          <p className="text-gray-600">
            Explore our curated collection of top-tier real estate properties, handpicked for premium visibility.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Slider {...sliderSettings}>
            {creativeProperties.map((property, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={property.img}
                  alt={property.title}
                  className="w-full h-[350px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                  <h3 className="text-2xl font-bold">{property.title}</h3>
                  <p className="text-sm mt-1">{property.location}</p>
                  <button className="mt-4 bg-indigo-600 px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section> */}

      {/* Tabbed Section */}
      <section>
        {activeTab === "content" && <Contentproduct />}
        {activeTab === "developer" && <DeveloperPlans />}
      </section>
    </div>
  );
}
