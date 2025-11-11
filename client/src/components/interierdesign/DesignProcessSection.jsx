import React, { useRef, useState } from "react";
import {
  Star,
  MapPin,
  ArrowLeftCircle,
  ArrowRightCircle,
  Phone,
  MessageCircle,
  Calendar,
} from "lucide-react";

const designerData = [
  {
    id: 1,
    name: "Modern Minimalist",
    rating: 4.7,
    experience: 5,
    location: "JP Nagar, Pune",
    discount: "Upto 15% off",
    valueBadge: "VALUE FOR MONEY",
    image:
      "https://i.pinimg.com/1200x/89/d9/b9/89d9b938281abeddc1449f97b331f17b.jpg",
    description:
      "Specialized in modern contemporary designs with space optimization",
    projects: 120,
    responseTime: "2 hours",
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 2,
    name: "Contemporary Luxury",
    rating: 4.7,
    experience: 5,
    location: "Wakad, Pune",
    discount: "Upto 25% off",
    valueBadge: "VALUE FOR MONEY",
    image:
      "https://i.pinimg.com/1200x/87/a0/5b/87a05b03cf0aa5a7a258994d05158b6c.jpg",
    description:
      "Specialized in modern contemporary designs with space optimization",
    projects: 120,
    responseTime: "2 hours",
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 3,
    name: "Scandinavian",
    rating: 4.7,
    experience: 5,
    location: "PCMS, Pune",
    discount: "Upto 10% off",
    valueBadge: "VALUE FOR MONEY",
    image:
      "https://i.pinimg.com/1200x/67/7b/f2/677bf2ea551a4f27fd645744c1d709da.jpg",
    description:
      "Specialized in modern contemporary designs with space optimization",
    projects: 120,
    responseTime: "2 hours",
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 4,
    name: "Decotales",
    rating: 4.7,
    experience: 5,
    location: "JP Nagar, Bangalore",
    discount: "Upto 15% off",
    valueBadge: "VALUE FOR MONEY",
    image:
      "https://i.pinimg.com/1200x/ef/99/cd/ef99cdb78697823a66fda2177d2623ab.jpg",
    description:
      "Specialized in modern contemporary designs with space optimization",
    projects: 120,
    responseTime: "2 hours",
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 5,
    name: "Indo Interiors",
    rating: 4.8,
    experience: 6,
    location: "Begalur, Bangalore",
    discount: "Upto 20% off",
    valueBadge: "ECONOMICAL",
    image:
      "https://i.pinimg.com/1200x/75/7a/32/757a32f51f25a67c1663e5cf5f7b7b0b.jpg",
    description: "Expert in traditional and fusion interior styles",
    projects: 85,
    responseTime: "1 hour",
    languages: ["English", "Hindi"],
  },
  {
    id: 6,
    name: "Homelane",
    rating: 4.5,
    experience: 10,
    location: "JP Nagar, Bangalore",
    discount: "Upto 15% off",
    valueBadge: "ECONOMICAL",
    image:
      "https://i.pinimg.com/736x/4d/0e/88/4d0e88c89b8f4e4508d40c6325ff08f3.jpg",
    description:
      "Premium luxury interior solutions with smart home integration",
    projects: 200,
    responseTime: "3 hours",
    languages: ["English", "Hindi", "Tamil"],
  },
  {
    id: 7,
    name: "Furdexo Home Interior",
    rating: 5.0,
    experience: 5,
    location: "Sector 4A, Gurgaon",
    discount: "Upto 25% off",
    valueBadge: "ECONOMICAL",
    image:
      "https://i.pinimg.com/474x/36/75/38/367538058b75910e6aeb9e39c1a85fe5.jpg",
    description: "Minimalist and Scandinavian design specialists",
    projects: 95,
    responseTime: "4 hours",
    languages: ["English", "Hindi"],
  },
];

const TopDesignersSection = () => {
  const [selectedDesigner, setSelectedDesigner] = useState(designerData[0]);
  const scrollRef = useRef(null);
  const CARD_WIDTH = 320;
  const CARD_MARGIN = 16;
  const SCROLL_AMOUNT = CARD_WIDTH + CARD_MARGIN;

  const manualScroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-teal-700 via-cyan-600 to-blue-500 font-sans text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-light mb-3 sm:mb-4">
            Our Top Interior Designers{" "}
            <span className="text-white font-normal">Spaceswala</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-medium">
            Connect with verified interior designers and transform your space
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Image */}
          <div className="relative group order-1 lg:order-none">
            <div className="relative h-72 sm:h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={selectedDesigner.image}
                alt={selectedDesigner.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-1 sm:mb-2">
                  {selectedDesigner.name}
                </h3>
                <div className="flex items-center text-base sm:text-lg mb-1 sm:mb-2 font-medium flex-wrap gap-x-2">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400 fill-current" />
                  <span>{selectedDesigner.rating}/5</span>
                  <span>•</span>
                  <span>{selectedDesigner.experience} Years Exp.</span>
                </div>
                <div className="flex items-center text-sm sm:text-base opacity-90 mt-1">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <span>{selectedDesigner.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Info */}
          <div>
            <div className="bg-white text-gray-900 rounded-2xl p-5 sm:p-8 shadow-lg mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3">
                About {selectedDesigner.name}
              </h3>
              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed mb-5 sm:mb-6 font-normal">
                {selectedDesigner.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5 sm:mb-6">
                <div className="text-center p-3 sm:p-4 bg-blue-100 rounded-lg border border-blue-200">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">
                    {selectedDesigner.projects}+
                  </div>
                  <div className="text-gray-700 text-xs sm:text-sm font-medium">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-xl sm:text-2xl font-bold text-blue-500">
                    {selectedDesigner.responseTime}
                  </div>
                  <div className="text-gray-700 text-xs sm:text-sm font-medium">
                    Avg. Response Time
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">
                  Languages Spoken:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDesigner.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-xs sm:text-sm text-gray-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <button className="flex items-center justify-center gap-2 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <Phone className="h-5 w-5" />
                Call Now
              </button>
              <button className="flex items-center justify-center gap-2 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </button>
              <button className="flex items-center justify-center gap-2 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <Calendar className="h-5 w-5" />
                Book Meeting
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="relative mt-12 sm:mt-16">
          <h4 className="text-2xl sm:text-3xl font-semibold text-white mb-5 sm:mb-6 text-center">
            Explore More Designers
          </h4>
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            >
              {designerData.map((designer) => (
                <div
                  key={designer.id}
                  onClick={() => setSelectedDesigner(designer)}
                  className={`flex-shrink-0 w-64 sm:w-72 bg-white border-2 rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 snap-center ${
                    selectedDesigner.id === designer.id
                      ? "border-blue-500 shadow-lg scale-[1.03]"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  <div className="h-36 sm:h-40 bg-gray-100 overflow-hidden">
                    <img
                      src={designer.image}
                      alt={designer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
                      {designer.name}
                    </h5>
                    <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current mr-1" />
                      <span className="font-medium">{designer.rating}</span>
                      <span className="mx-1">•</span>
                      <span>{designer.experience} yrs</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span className="truncate">{designer.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Buttons */}
            <button
              onClick={() => manualScroll("left")}
              className="hidden sm:flex absolute -left-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow-lg text-gray-600 hover:text-blue-600 transition-colors duration-200 border border-gray-200 z-10"
            >
              <ArrowLeftCircle className="h-6 w-6" />
            </button>
            <button
              onClick={() => manualScroll("right")}
              className="hidden sm:flex absolute -right-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow-lg text-gray-600 hover:text-blue-600 transition-colors duration-200 border border-gray-200 z-10"
            >
              <ArrowRightCircle className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopDesignersSection;
