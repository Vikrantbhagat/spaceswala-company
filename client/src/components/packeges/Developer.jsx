import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// --- Custom Arrow Components (for Featured Developers/Brokers) ---
function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full shadow-lg border border-gray-200`}
        style={{ ...style, display: "block", right: "-40px" }}
        onClick={onClick}
      >
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
      </div>
    );
}

function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full shadow-lg border border-gray-200`}
        style={{ ...style, display: "block", left: "-40px" }}
        onClick={onClick}
      >
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
      </div>
    );
}
// -----------------------------------------------------------------


export default function Developer() {
  const [activeTab, setActiveTab] = useState("developer");
  // Set default to "Showcase" as per your latest highlighted image
  const [selectedPackageTitle, setSelectedPackageTitle] = useState("Showcase"); 

  const adPackages = [
    {
      title: "Site Take Over",
      desc: "Premium visibility on homepage and key landing pages.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/sitetake/800/600", 
      usps: [
        "Most premium slot with 100% visibility to all users visiting the home page",
        "USPs of the projects can be showcased on the homepage itself",
        "Maximum brand impact and recall for your projects",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1590487988358-b6efd929729a?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1598928506311-44d0eb4ef27d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "1 Cr",
      city: "Mumbai",
      apartment: "Targeted Audience"
    },
    {
      title: "City Slot",
      desc: "Boost your project’s presence in selected cities.",
      // New distinct image
      img: "https://images.unsplash.com/photo-1505691938895-1758d5feb26e?auto=format&fit=crop&w=800&q=100", 
      usps: [
        "Unique City slot ideal for Developer branding and showcasing multiple projects.",
        "Increased localized traffic to your listings.",
        "Enhanced visibility within chosen city search results.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154211-7c7a3c91b6d2?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "80 Lakh",
      city: "Bangalore",
      apartment: "Premium Apartments"
    },
    {
      title: "Top Project",
      desc: "Feature your project at the top of search results.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/topproject/800/600",
      usps: [
        "Appear prominently in user search queries.",
        "Higher click-through rates due to prime positioning.",
        "Gain a competitive edge over other listings.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1497366811353-68707d5f04e0?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1560185127-6a4c3f76b6b5?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "2 Cr",
      city: "Pune",
      apartment: "Luxury Flats"
    },
    {
      title: "Featured Developer",
      desc: "Developer specific slot for branding and showcasing paid project portfolio.",
      // New distinct image
      img: "https://images.unsplash.com/photo-1449844078869-95a94d8c8942?auto=format&fit=crop&w=800&q=100", 
      usps: [
        "Developer specific slot that can be used for branding and showcasing paid project portfolio",
        "Directs users to an exclusive microsite highlighting paid projects",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "50 Lakh",
      city: "Chennai",
      apartment: "Commercial Projects"
    },
    {
      title: "Trending Projects",
      desc: "Get noticed by featuring in the trending section.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/trending/800/600",
      usps: [
        "Feature your project in the trending section for high visibility.",
        "Capture users interested in the latest developments.",
        "Ideal for new launches and fast-selling projects.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1544498522-6b95c3707ce4?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "30 Lakh",
      city: "Hyderabad",
      apartment: "Residential"
    },
    {
      title: "Billboard",
      desc: "High-impact brand advertising across the site.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/billboard/800/600",
      usps: [
        "Prominent billboard space for maximum brand exposure.",
        "High frequency of impressions on multiple pages.",
        "Build strong brand recall with large creative space.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1579546059438-e6b3b27b3b9b?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "1.5 Cr",
      city: "National",
      apartment: "All Segments"
    },
    {
      title: "Mini Billboard",
      desc: "Compact, effective brand visibility.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/minibillboard/800/600", 
      usps: [
        "Smaller, strategically placed ad slot.",
        "Cost-effective solution for consistent brand presence.",
        "Maintains visibility without dominating the screen.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1564013799818-458a1d0dc522?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "75 Lakh",
      city: "Multiple Cities",
      apartment: "Mid-Segment"
    },
    {
      title: "Showcase",
      desc: "Dedicated project detail page enhancement.",
      // Replaced with a highly reliable and distinct photo from a different source
      img: "https://picsum.photos/seed/showcase/800/600", 
      usps: [
        "Elevate your project listing with premium features.",
        "Detailed information display and enhanced media options.",
        "Convert interest into leads with compelling visuals.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1564501099688-66a9d19a4e21?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "40 Lakh",
      city: "Targeted",
      apartment: "High-Value"
    },
    {
      title: "Premium Broker",
      desc: "High-visibility slot dedicated to highlighting top brokers.",
      // New distinct image
      img: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=100",
      usps: [
        "Exclusive slot for top-rated individual brokers and firms.",
        "Showcase your profile, ratings, and active listings prominently.",
        "Direct lead generation and brand association with quality service.",
      ],
      detailImages: [
        "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1200&q=80"
      ],
      price: "25 Lakh",
      city: "Local",
      apartment: "All Properties"
    },
  ];

  // Dummy Data for Sliders (Developers/Brokers) - Images here are fine for showcase cards
  const featuredDevelopers = [
    {
      logo: "https://via.placeholder.com/60x60/4c51bf/ffffff?text=AD",
      name: "SATYA INFRA",
      projects: 184,
      ratings: 4.2,
      desc: "SATYA INFRA is one of the pioneering real estate developers in the strong real estate...",
      mainImage: "https://images.unsplash.com/photo-1590487988358-b6efd929729a?auto=format&fit=crop&w=400&q=60",
      price: "₹88.74 L - 1.25 Cr"
    },
    {
      logo: "https://via.placeholder.com/60x60/9f7aea/ffffff?text=TD",
      name: "TIRUMALA DEVS",
      projects: 197,
      ratings: 4.5,
      desc: "Tirumala Projects, a registered company of Tirumala Group, is involved in real estate...",
      mainImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=60",
      price: "₹1.03 Cr - 1.58 Cr"
    },
    {
      logo: "https://via.placeholder.com/60x60/f56565/ffffff?text=SK",
      name: "SRI KRISHNA",
      projects: 51,
      ratings: 4.0,
      desc: "Vishal Projects is one of the promising developers of quality residential projects and...",
      mainImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=400&q=60",
      price: "₹2.00 Cr - 2.54 Cr"
    },
  ];

  const premiumBrokers = [
    {
      logo: "https://via.placeholder.com/60x60/38a169/ffffff?text=RB",
      name: "REALTY BROKERS",
      listings: 250,
      ratings: 4.8,
      desc: "Realty Brokers is a leading real estate firm specializing in high-end residential sales...",
      mainImage: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=400&q=60",
      price: "250+ Verified Listings"
    },
    {
      logo: "https://via.placeholder.com/60x60/ed8936/ffffff?text=GP",
      name: "GLOBAL PROPERTIES",
      listings: 150,
      ratings: 4.6,
      desc: "Global Properties offers personalized service for clients in commercial and luxury rental market...",
      mainImage: "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=400&q=60",
      price: "15+ Years Experience"
    },
    {
      logo: "https://via.placeholder.com/60x60/6b46c1/ffffff?text=CS",
      name: "CITY SALES",
      listings: 102,
      ratings: 4.1,
      desc: "City Sales is your trusted local partner for fast and reliable property transactions...",
      mainImage: "https://images.unsplash.com/photo-1564013799818-458a1d0dc522?auto=format&fit=crop&w=400&q=60",
      price: "Top Rated in Pune"
    },
  ];

  const showcasePackages = ["Featured Developer", "Premium Broker"]; // Packages with the custom 2-column + slider layout

  // Find the currently selected package details
  const selectedPackage = adPackages.find(pkg => pkg.title === selectedPackageTitle) || adPackages.find(pkg => pkg.title === "Showcase");

  // Slider settings for the detail view 
  const detailSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true
  };

  // Slider settings for the showcase sections
  const showcaseSliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  };


  // Helper function to render the showcase cards (for developers and brokers)
  const renderShowcaseCard = (item, isBroker) => (
    <div className="px-3" key={item.name}>
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        {/* Profile Info Card */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3 mb-3">
            <img src={item.logo} alt="Logo" className="w-10 h-10 rounded-full object-cover border border-gray-300" />
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-900">{item.name}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span>{isBroker ? `${item.listings} Listings` : `${item.projects} Projects`}</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                <span className="flex items-center">
                  {item.ratings} <svg className="w-3 h-3 ml-0.5 text-yellow-500 fill-current" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-600 line-clamp-2">{item.desc}</p>
        </div>
        {/* Project/Listing Showcase */}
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
      {/* ===== Hero Section (Kept for full component structure) ===== */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-start justify-center pt-24"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1900&q=100')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/0"></div>
        <div className="relative z-10 text-center px-4 md:px-8">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-xl mb-3">
            Want to List your property for sale or rent?
          </h3>
          <p className="text-base md:text-lg text-gray-200 drop-shadow-md">
            Explore our partner products tailor made just for you
          </p>
          <p className="text-lg md:text-xl text-white font-serif mt-4 italic drop-shadow-md">
            Parr....se Perfect
          </p>
        </div>
      </section><br></br><br></br>

      {/* ===== Tabs (Broker/Developer) ===== */}
      <div className="flex justify-start max-w-6xl mx-auto px-6 md:px-12 -mt-4">
        <div className="flex space-x-8 text-lg font-semibold text-gray-700">
          <button
            onClick={() => setActiveTab("broker")}
            className={`pb-2 transition duration-200 ${activeTab === "broker" ? "text-gray-900 border-b-2 border-indigo-600" : "hover:text-gray-800"}`}
          >
            Broker
          </button>
          <button
            onClick={() => setActiveTab("developer")}
            className={`pb-2 transition duration-200 ${activeTab === "developer" ? "text-gray-900 border-b-2 border-indigo-600" : "hover:text-gray-800"}`}
          >
            Developer
          </button>
        </div>
      </div>
      <div className="border-b border-gray-200 max-w-6xl mx-auto px-6 md:px-12 mb-10"></div>

      {/* ===== Developer Content Container ===== */}
      {activeTab === "developer" && (
        <section className="px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">AD PRODUCTS</h3>
            <p className="text-base text-gray-600 mb-12">Best-in-industry products to give maximum project and brand visibility</p>

            {/* Ad Package Thumbnails */}
            <div className="flex flex-wrap gap-x-6 gap-y-4 mb-20">
              {adPackages.map((pkg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col items-center w-24 cursor-pointer transform transition-transform duration-200 ease-out ${pkg.title === selectedPackageTitle ? "scale-105" : ""} hover:scale-105 active:scale-95`} 
                  onClick={() => setSelectedPackageTitle(pkg.title)}
                >
                  <div className={`w-full h-16 bg-gray-100 rounded-lg overflow-hidden border-2 ${pkg.title === selectedPackageTitle ? "border-indigo-600 shadow-md" : "border-transparent"}`}>
                    {/* *** FINAL FIX APPLIED: Using a combination of reliable image sources and Tailwind class overrides for maximum compatibility. *** */}
                    <img 
                        src={pkg.img} 
                        alt={pkg.title} 
                        // Added max-w-none to prevent any overriding size constraints and object-cover!important for fill control
                        className="w-full h-full object-cover max-w-none !important" 
                    /> 
                  </div>
                  <p className={`text-xs mt-2 font-medium text-center ${pkg.title === selectedPackageTitle ? "text-gray-900" : "text-gray-700"}`}>{pkg.title}</p>
                </div>
              ))}
            </div>

            {/* Conditional Rendering of Detail Sections */}
            
            {/* 1. Generic Ad Package Detail View (for Site Take Over, City Slot, Top Project, Trending Projects, Billboard, Mini Billboard, Showcase) */}
            {!showcasePackages.includes(selectedPackageTitle) && selectedPackage && (
              <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
                {/* Left: USPs and Button */}
                <div className="lg:w-1/3 pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{selectedPackage.title} Details</h3>
                  <p className="text-gray-700 mb-4">{selectedPackage.desc}</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-3 pl-4">
                    {selectedPackage.usps.map((usp, i) => (
                      <li key={i}>{usp}</li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <button className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105">
                      I'm interested
                    </button>
                  </div>
                </div>

                {/* Right: Images Slider */}
                <div className="lg:w-2/3">
                  <Slider {...detailSliderSettings}>
                    {selectedPackage.detailImages.map((img, idx) => (
                      <div key={idx} className="relative px-2">
                        <div className="aspect-video bg-cover bg-center rounded-xl shadow-2xl" style={{ backgroundImage: `url('${img}')`, minHeight: "350px" }}></div>
                        <div className="absolute bottom-4 left-4 bg-black/60 text-white px-4 py-2 rounded-md flex flex-col space-y-1">
                          <span className="text-sm font-semibold">Price: {selectedPackage.price}</span>
                          <span className="text-sm font-semibold">City: {selectedPackage.city}</span>
                          <span className="text-sm font-semibold">Apartment: {selectedPackage.apartment}</span>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>
            )}


            {/* 2. Featured Developer Section (Custom Showcase Layout) */}
            {selectedPackageTitle === "Featured Developer" && (
                <div className="flex flex-col lg:flex-row gap-12 items-start mt-10 mb-20">
                  {/* Left Column: Description & Button */}
                  <div className="lg:w-1/3 pt-2 pr-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Featured developer</h3>
                    <p className="text-base text-gray-600 mb-8">
                      {adPackages.find(pkg => pkg.title === "Featured Developer")?.desc}
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-3 pl-4 text-sm">
                      {adPackages.find(pkg => pkg.title === "Featured Developer")?.usps.map((usp, i) => (
                        <li key={i}>{usp}</li>
                      ))}
                    </ul>
                    <div className="mt-10">
                      <button className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105">
                        I'm interested
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Featured Developers Slider */}
                  <div className="lg:w-2/3 w-full relative">
                    <h4 className="text-base font-semibold text-gray-700 mb-4">Featured Developers</h4>
                    <p className="text-xs text-gray-500 mb-4">Most reputed developers here. Exclusive slot for you.</p>
                    <div className="relative px-4">
                      <Slider {...showcaseSliderSettings} className="developer-slider">
                        {featuredDevelopers.map(dev => renderShowcaseCard(dev, false))}
                      </Slider>
                    </div>
                  </div>
                </div>
            )}
            
            {/* 3. Premium Broker Section (Custom Showcase Layout) */}
            {selectedPackageTitle === "Premium Broker" && (
                <>
                {/* --- Horizontal Separator --- */}
                <div className="border-b border-gray-200 my-16"></div>

                <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
                  {/* Left Column: Description & Button */}
                  <div className="lg:w-1/3 pt-2 pr-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Broker</h3>
                    <p className="text-base text-gray-600 mb-8">
                      {adPackages.find(pkg => pkg.title === "Premium Broker")?.desc}
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-3 pl-4 text-sm">
                      {adPackages.find(pkg => pkg.title === "Premium Broker")?.usps.map((usp, i) => (
                        <li key={i}>{usp}</li>
                      ))}
                    </ul>
                    <div className="mt-10">
                      <button className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105">
                        I'm interested
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Premium Brokers Slider */}
                  <div className="lg:w-2/3 w-full relative">
                    <h4 className="text-base font-semibold text-gray-700 mb-4">Top Premium Brokers</h4>
                    <p className="text-xs text-gray-500 mb-4">Handpicked brokers with the best service record. Connect now.</p>
                    <div className="relative px-4">
                      <Slider {...showcaseSliderSettings} className="broker-slider">
                        {premiumBrokers.map(broker => renderShowcaseCard(broker, true))}
                      </Slider>
                    </div>
                  </div>
                </div>
                </>
            )}

          </div>
        </section>
      )}
    </div>
  );
}