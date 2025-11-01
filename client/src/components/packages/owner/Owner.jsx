import React, { useState, useRef, useMemo } from "react";
import UpgradeBannerSection from "../owner/UpgradeBannerSection";
import PricingComparisonTableSection from "../owner/PricingSection";
import OwnerTrustSection from "../owner/OwenerTrusTsection";
import BenefitsSection from "../owner/Benifit";
import HowItWorksSection from "../owner/HowItWork";
import TestimonialsSection from "../owner/Testimonials";
import FAQSection from "../owner/Faq";

const OwnerPage = () => {
  const [propertyType, setPropertyType] = useState("For Rent");
  const scrollRef = useRef(null);
  const scrollAmount = 300;

  const scroll = (direction) => {
    if (scrollRef.current) {
      direction === "left"
        ? (scrollRef.current.scrollLeft -= scrollAmount)
        : (scrollRef.current.scrollLeft += scrollAmount);
    }
  };

  const allPlansDetailed = useMemo(
    () => ({
      "For Rent": [
        // ... keep all plan data unchanged
      ],
      "For Sell": [
        // ... keep all plan data unchanged
      ],
      "For Buy": [
        // ... keep all plan data unchanged
      ],
    }),
    []
  );

  const selectedPlansDetailed =
    allPlansDetailed[propertyType] || allPlansDetailed["For Rent"];

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen font-sans tracking-wide">
      {/* 🌟 Hero Section */}
      <section
        className="text-center py-28 px-6 rounded-b-xl shadow-xl text-white relative"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(99,102,241,0.6), rgba(139,92,246,0.6)), url('https://i.pinimg.com/736x/63/ca/be/63cabe1f5da579c0ac1cd112f2e28af6.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-normal mb-4 tracking-wide leading-relaxed">
          Welcome, Property Owners
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 opacity-90 font-light leading-relaxed tracking-wide">
          Manage your listings, gain visibility insights, and upgrade your plan to reach
          maximum potential buyers or renters.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-indigo-700 px-8 py-3 font-normal rounded-full shadow-lg hover:bg-gray-100 transition duration-200 transform hover:scale-105 tracking-wide">
            Manage Listings
          </button>
          <a
            href="#pricing-compare"
            className="inline-block border-2 border-white text-white px-8 py-3 font-normal rounded-full hover:bg-white hover:text-indigo-700 transition duration-200 transform hover:scale-105 tracking-wide"
          >
            View Pricing
          </a>
        </div>
      </section>

      {/* 💎 Upgrade Banner Section */}
      <UpgradeBannerSection
        propertyType={propertyType}
        setPropertyType={setPropertyType}
      />

      {/* ⚡ Pricing Comparison Table */}
      <PricingComparisonTableSection
        id="pricing-compare"
        plans={selectedPlansDetailed}
      />

      {/* 🏢 Additional Sections */}
      <OwnerTrustSection />
      <BenefitsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
    </div>
  );
};

export default OwnerPage;
