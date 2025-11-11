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
    } transform -translate-y-1/2 bg-white text-indigo-600 p-2 rounded-full shadow-lg hover:bg-indigo-50 transition z-20`}
  >
    {direction === "next" ? (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 5l7 7-7 7"
        />
      </svg>
    ) : (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M15 19l-7-7 7-7"
        />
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
    <div className="bg-white text-gray-900 font-sans tracking-wide leading-relaxed">

      {/* Hero Section */}
      <section
        className="relative h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${sitetakeImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/0 z-10"></div>
        <div className="relative z-20 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-4 drop-shadow-lg tracking-wide">
            Showcase Your Properties. Reach Genuine Buyers.
          </h1>
          <p className="text-gray-200 text-lg font-light max-w-2xl mx-auto mb-6 leading-relaxed">
            Partner with Spaceswala to present your real estate projects with stunning visual appeal.
          </p>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition tracking-wide">
            Get Started Today
          </button>
        </div>
      </section>

      {/* Hero Buttons to switch tabs */}
      <div className="max-w-6xl mx-auto text-center py-12 flex justify-center gap-4">
        <button
          className={`px-6 py-2 rounded-lg font-light transition tracking-wide ${
            activeTab === "content" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("content")}
        >
          Content Products
        </button>
        <button
          className={`px-6 py-2 rounded-lg font-light transition tracking-wide ${
            activeTab === "developer" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("developer")}
        >
          Developer Plans
        </button>
      </div>

      {/* Tabbed Section */}
      <section>
        {activeTab === "content" && <Contentproduct />}
        {activeTab === "developer" && <DeveloperPlans />}
      </section>

      {/* Optional: Slider for creativeProperties */}
      <section className="max-w-6xl mx-auto py-12">
        <Slider {...sliderSettings}>
          {creativeProperties.map((property, index) => (
            <div key={index} className="px-4">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img src={property.img} alt={property.title} className="w-full h-64 object-cover" />
                <div className="p-4 bg-white">
                  <h3 className="text-lg font-semibold">{property.title}</h3>
                  <p className="text-gray-600">{property.location}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>
    </div>
  );
}
