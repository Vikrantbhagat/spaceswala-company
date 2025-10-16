import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// --- Image imports ---
import sitetakeImg from "../../images/sitetech.jpg";
import citySlotImg from "../../images/cityslot.jpg";
import topProjectImg from "../../images/topproject.jpg";
import featuredDev1 from "../../images/featured-dev1.jpg";
import featuredDev2 from "../../images/featured-dev2.jpg";
import featuredDev3 from "../../images/trending.jpg";
import billbord from "../../images/premium-broker1.jpg";
import miniBillbord from "../../images/premium-broker2.jpg";
import showcase from "../../images/showcase.jpg";

// --- Slider Arrows ---
function SampleNextArrow({ className, style, onClick }) {
  return (
    <div
      className={`${className} absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full shadow-lg border border-gray-200`}
      style={{ ...style, display: "block", right: "-40px" }}
      onClick={onClick}
    >
      <svg
        className="w-5 h-5 text-indigo-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 5l7 7-7 7"
        ></path>
      </svg>
    </div>
  );
}

function SamplePrevArrow({ className, style, onClick }) {
  return (
    <div
      className={`${className} absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full shadow-lg border border-gray-200`}
      style={{ ...style, display: "block", left: "-40px" }}
      onClick={onClick}
    >
      <svg
        className="w-5 h-5 text-indigo-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M15 19l-7-7 7-7"
        ></path>
      </svg>
    </div>
  );
}

export default function Developer() {
  // --- State ---
  const [activeTab, setActiveTab] = useState("developer");
  const [selectedPackageTitle, setSelectedPackageTitle] = useState(
    "Site Take Over"
  );

  // --- Ad Packages ---
  const adPackages = [
    {
      title: "Site Take Over",
      desc: "Premium visibility on homepage and key landing pages.",
      img: sitetakeImg,
      usps: [
        "Most premium slot with 100% visibility to all users visiting the home page",
        "USPs of the projects can be showcased on the homepage itself",
        "Maximum brand impact and recall for your projects",
      ],
      detailImages: [sitetakeImg, citySlotImg, topProjectImg],
      price: "1 Cr",
      city: "Mumbai",
      apartment: "Targeted Audience",
    },
    {
      title: "City Slot",
      desc: "Boost your project’s presence in selected cities.",
      img: citySlotImg,
      usps: [
        "Unique City slot ideal for Developer branding and showcasing multiple projects.",
        "Increased localized traffic to your listings.",
        "Enhanced visibility within chosen city search results.",
      ],
      detailImages: [citySlotImg, topProjectImg],
      price: "80 Lakh",
      city: "Bangalore",
      apartment: "Premium Apartments",
    },
    {
      title: "Top Project",
      desc: "Feature your project at the top of search results.",
      img: topProjectImg,
      usps: [
        "Appear prominently in user search queries.",
        "Higher click-through rates due to prime positioning.",
        "Gain a competitive edge over other listings.",
      ],
      detailImages: [topProjectImg, citySlotImg],
      price: "2 Cr",
      city: "Pune",
      apartment: "Luxury Flats",
    },
    {
      title: "Featured Developer",
      desc: "Developer specific slot for branding and showcasing paid project portfolio.",
      img: featuredDev1,
      usps: [
        "Developer specific slot that can be used for branding and showcasing paid project portfolio",
        "Directs users to an exclusive microsite highlighting paid projects",
      ],
      detailImages: [featuredDev1, featuredDev2, featuredDev3],
      price: "50 Lakh",
      city: "Chennai",
      apartment: "Commercial Projects",
    },
    {
      title: "Premium Broker",
      desc: "High-visibility slot dedicated to highlighting top brokers.",
      img: billbord,
      usps: [
        "Exclusive slot for top-rated individual brokers and firms.",
        "Showcase your profile, ratings, and active listings prominently.",
        "Direct lead generation and brand association with quality service.",
      ],
      detailImages: [billbord, miniBillbord, showcase],
      price: "25 Lakh",
      city: "Local",
      apartment: "All Properties",
    },
  ];

  // --- Featured Developers ---
  const featuredDevelopers = [
    {
      logo: featuredDev1,
      name: "SATYA INFRA",
      projects: 184,
      ratings: 4.2,
      desc: "SATYA INFRA is one of the pioneering real estate developers...",
      mainImage: featuredDev1,
      price: "₹88.74 L - 1.25 Cr",
    },
    {
      logo: featuredDev2,
      name: "TIRUMALA DEVS",
      projects: 197,
      ratings: 4.5,
      desc: "Tirumala Projects, a registered company...",
      mainImage: featuredDev2,
      price: "₹1.03 Cr - 1.58 Cr",
    },
    {
      logo: featuredDev3,
      name: "SRI KRISHNA",
      projects: 51,
      ratings: 4.0,
      desc: "Vishal Projects is one of the promising developers...",
      mainImage: featuredDev3,
      price: "₹2.00 Cr - 2.54 Cr",
    },
  ];

  // --- Premium Brokers ---
  const premiumBrokers = [
    {
      logo: billbord,
      name: "REALTY BROKERS",
      listings: 250,
      ratings: 4.8,
      desc: "Realty Brokers is a leading real estate firm specializing...",
      mainImage: billbord,
      price: "250+ Verified Listings",
    },
    {
      logo: miniBillbord,
      name: "GLOBAL PROPERTIES",
      listings: 150,
      ratings: 4.6,
      desc: "Global Properties offers personalized service...",
      mainImage: miniBillbord,
      price: "15+ Years Experience",
    },
    {
      logo: showcase,
      name: "CITY SALES",
      listings: 102,
      ratings: 4.1,
      desc: "City Sales is your trusted local partner...",
      mainImage: showcase,
      price: "Top Rated in Pune",
    },
  ];

  const showcasePackages = ["Featured Developer", "Premium Broker"];
  const selectedPackage =
    adPackages.find((pkg) => pkg.title === selectedPackageTitle) || adPackages[0];

  // --- Slider Settings ---
  const detailSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const showcaseSliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  const renderShowcaseCard = (item, isBroker) => (
    <div className="px-3" key={item.name}>
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3 mb-3">
            <img
              src={item.logo}
              alt={item.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-300"
            />
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-900">{item.name}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span>
                  {isBroker ? `${item.listings} Listings` : `${item.projects} Projects`}
                </span>
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                <span className="flex items-center">
                  {item.ratings}{" "}
                  <svg
                    className="w-3 h-3 ml-0.5 text-yellow-500 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-600 line-clamp-2">{item.desc}</p>
        </div>
        <div className="relative">
          <img src={item.mainImage} alt="Project" className="w-full h-32 object-cover" />
          <div className="absolute bottom-0 left-0 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-tr-lg font-semibold">
            {item.price}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-start justify-center pt-24"
        style={{ backgroundImage: `url(${sitetakeImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/0"></div>
        <div className="relative z-10 text-center px-4 md:px-8">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-xl mb-3">
            Want to List your property for sale or rent?
          </h3>
          <p className="text-base md:text-lg text-gray-200 drop-shadow-md">
            Explore our partner products tailor made just for you
          </p>
        </div>
      </section>

      <br />
      <br />

      {/* Tabs */}
      <div className="flex justify-start max-w-6xl mx-auto px-6 md:px-12 -mt-4">
        <div className="flex space-x-8 text-lg font-semibold text-gray-700">
          <button
            onClick={() => setActiveTab("broker")}
            className={`pb-2 transition duration-200 ${
              activeTab === "broker"
                ? "text-gray-900 border-b-2 border-indigo-600"
                : "hover:text-gray-800"

                

            }`}
          >
            Broker
            
          </button>
          <button
            onClick={() => setActiveTab("developer")}
            className={`pb-2 transition duration-200 ${
              activeTab === "developer"
                ? "text-gray-900 border-b-2 border-indigo-600"
                : "hover:text-gray-800"
            }`}
          >
            Developer
          </button>
        </div>
        
      </div>
      <div className="border-b border-gray-200 max-w-6xl mx-auto px-6 md:px-12 mb-10"></div>

      {/* Developer Tab */}
      {activeTab === "developer" && (
        <section className="px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">AD PRODUCTS</h3>
            <p className="text-base text-gray-600 mb-12">
              Best-in-industry products to give maximum project and brand visibility
            </p>
            {/* Ad Packages */}
            <div className="flex flex-wrap gap-x-6 gap-y-4 mb-20">
              {adPackages.map((pkg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center w-24 cursor-pointer transform transition-transform duration-200 ease-out ${
                    pkg.title === selectedPackageTitle ? "scale-105" : ""
                  } hover:scale-105 active:scale-95`}
                  onClick={() => setSelectedPackageTitle(pkg.title)}
                >
                  <div
                    className={`w-full h-16 bg-gray-100 rounded-lg overflow-hidden border-2 ${
                      pkg.title === selectedPackageTitle
                        ? "border-indigo-600 shadow-md"
                        : "border-transparent"
                    }`}
                  >
                    <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" />
                  </div>
                  <p
                    className={`text-xs mt-2 font-medium text-center ${
                      pkg.title === selectedPackageTitle ? "text-gray-900" : "text-gray-700"
                    }`}
                  >
                    {pkg.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Package Details */}
            {!showcasePackages.includes(selectedPackageTitle) && selectedPackage && (
              <div className="mb-20">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Text side */}
                  <div>
                    <h4 className="text-3xl font-bold mb-4">{selectedPackage.title}</h4>
                    <p className="text-gray-600 mb-6">{selectedPackage.desc}</p>
                    <ul className="space-y-3 pl-5 mb-8 text-gray-700">
                      {selectedPackage.usps.map((usp, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg
                            className="flex-shrink-0 w-5 h-5 mr-2 text-indigo-600 mt-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="list-disc">{usp}</span>
                        </li>
                      ))}
                    </ul>
                    <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300">
                      I'm interested
                    </button>
                  </div>

                  {/* Slider side */}
                  <div className="relative p-6 bg-white border border-gray-200 rounded-xl shadow-2xl">
                    <Slider {...detailSliderSettings}>
                      {selectedPackage.detailImages.map((img, idx) => (
                        <div key={idx} className="relative p-1">
                          <img
                            src={img}
                            alt={`${selectedPackage.title} detail ${idx + 1}`}
                            className="w-full max-h-[300px] object-contain mx-auto rounded-lg border border-gray-100"
                          />
                        </div>
                      ))}
                    </Slider>
                  </div>
                </div>
              </div>
            )}

            {/* Showcase */}
            {showcasePackages.includes(selectedPackageTitle) && (
              <div className="mb-20">
                <h4 className="text-2xl font-bold mb-8">{selectedPackageTitle} Examples</h4>
                <div className="relative">
                  <Slider {...showcaseSliderSettings}>
                    {(selectedPackageTitle === "Featured Developer"
                      ? featuredDevelopers
                      : premiumBrokers
                    ).map((item) =>
                      renderShowcaseCard(
                        item,
                        selectedPackageTitle === "Premium Broker"
                      )
                    )}
                  </Slider>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Broker Tab */}
      {activeTab === "broker" && (
        <section className="px-6 md:px-12 py-10">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-6">
              Top Premium Brokers
            </h3>
            <div className="relative">
              <Slider {...showcaseSliderSettings}>
                {premiumBrokers.map((broker) => renderShowcaseCard(broker, true))}
              </Slider>
            </div>
            <div className="mt-12 text-center">
              <button className="px-8 py-4 bg-indigo-600 text-white font-bold text-lg rounded-lg shadow-xl hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02]">
                List My Properties Now
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
