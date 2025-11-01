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
    name: "Decotales",
    rating: 4.7,
    experience: 5,
    location: "JP Nagar, Bangalore",
    discount: "Upto 15% off",
    valueBadge: "VALUE FOR MONEY",
    image:
      "https://i.pinimg.com/736x/55/f3/2e/55f32ec97eef7bc8950bfaf559884696.jpg",
    description:
      "Specialized in modern contemporary designs with space optimization",
    projects: 120,
    responseTime: "2 hours",
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 2,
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
    id: 3,
    name: "Homelane",
    rating: 4.5,
    experience: 10,
    location: "Wakad, pune",
    discount: "Upto 15% off",
    valueBadge: "ECONOMICAL",
    image:
      "https://i.pinimg.com/736x/a3/0d/5c/a30d5c8bc6a683a7267897062f953f91.jpg",
    description:
      "Premium luxury interior solutions with smart home integration",
    projects: 200,
    responseTime: "3 hours",
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    id: 4,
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
  {
    id: 5,
    name: "Livspace",
    rating: 4.6,
    experience: 8,
    location: "Whitefield, Bangalore",
    discount: "Upto 10% off",
    valueBadge: "PREMIUM",
    image:
      "https://i.pinimg.com/1200x/1d/9e/21/1d9e215a59b01864894fbbdd2f2690a1.jpg",
    description: "End-to-end home interior design and execution services",
    projects: 350,
    responseTime: "2.5 hours",
    languages: ["English", "Hindi", "Telugu"],
  },
  {
    id: 6,
    name: "Design Cafe",
    rating: 4.9,
    experience: 7,
    location: "Koramangala, pune",
    discount: "Upto 18% off",
    valueBadge: "LUXURY",
    image:
      "https://i.pinimg.com/1200x/4d/67/71/4d6771f4848f601a0c972c14181a3b22.jpg",
    description: "Customized designs with a focus on aesthetics and functionality",
    projects: 180,
    responseTime: "1.5 hours",
    languages: ["English", "Kannada"],
  },
  {
    id: 7,
    name: "Bonito Designs",
    rating: 4.4,
    experience: 6,
    location: "HSR Layout, pune",
    discount: "Upto 12% off",
    valueBadge: "MODERN",
    image:
      "https://i.pinimg.com/1200x/df/c0/4d/dfc04daab01ff5dd0730adbe6f5a6a3a.jpg",
    description: "Trendy and contemporary designs for urban homes",
    projects: 150,
    responseTime: "3 hours",
    languages: ["English", "Hindi", "Malayalam"],
  },
  {
    id: 8,
    name: "Spacejoy",
    rating: 4.7,
    experience: 4,
    location: "Electronic City, pune",
    discount: "Upto 22% off",
    valueBadge: "DIGITAL-FIRST",
    image:
      "https://i.pinimg.com/1200x/4d/c2/01/4dc201361bcc2be043b1689b3c1baf99.jpg",
    description: "Online interior design with 3D visualization",
    projects: 100,
    responseTime: "2 hours",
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
    // 🎨 Background changed to blue gradient
<section className="py-16 md:py-20 bg-gradient-to-r from-teal-700 via-cyan-600 to-blue-500 font-sans text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-light mb-4">
            Our Top Interior Designers{" "}
            <span className="text-white font-normal">Spaceswala</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-medium">
            Connect with verified interior designers and transform your space
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Image */}
          <div className="relative group">
            <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={selectedDesigner.image}
                alt={selectedDesigner.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-4xl font-semibold mb-2">
                  {selectedDesigner.name}
                </h3>
                <div className="flex items-center text-lg mb-2 font-medium">
                  <Star className="h-6 w-6 text-yellow-400 fill-current mr-2" />
                  <span>{selectedDesigner.rating}/5</span>
                  <span className="mx-2">•</span>
                  <span>{selectedDesigner.experience} Years Exp.</span>
                </div>
                <div className="flex items-center text-lg opacity-90">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{selectedDesigner.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Info */}
          <div>
            <div className="bg-white text-gray-900 rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-semibold mb-3">
                About {selectedDesigner.name}
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6 font-normal">
                {selectedDesigner.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-100 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedDesigner.projects}+
                  </div>
                  <div className="text-gray-700 text-sm font-medium">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-500">
                    {selectedDesigner.responseTime}
                  </div>
                  <div className="text-gray-700 text-sm font-medium">
                    Avg. Response Time
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Languages Spoken:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDesigner.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-sm text-gray-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button className="flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-white-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <Phone className="h-5 w-5" />
                Call Now
              </button>
              <button className="flex items-center justify-center gap-2 py-4 bg-blue-600 from-blue-400 to-blue-600 hover:from-white-500 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </button>
              <button className="flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-white-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">
                <Calendar className="h-5 w-5" />
                Book Meeting
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="relative mt-16">
          <h4 className="text-3xl font-semibold text-white mb-6 text-center">
            Explore More Designers
          </h4>
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide"
            >
              {designerData.map((designer) => (
                <div
                  key={designer.id}
                  onClick={() => setSelectedDesigner(designer)}
                  className={`flex-shrink-0 w-72 bg-white border-2 rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 ${
                    selectedDesigner.id === designer.id
                      ? "border-blue-500 shadow-lg scale-[1.03]"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  <div className="h-40 bg-gray-100 overflow-hidden">
                    <img
                      src={designer.image}
                      alt={designer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-1">
                      {designer.name}
                    </h5>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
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
              className="absolute -left-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow-lg text-gray-600 hover:text-blue-600 transition-colors duration-200 border border-gray-200 z-10"
            >
              <ArrowLeftCircle className="h-6 w-6" />
            </button>
            <button
              onClick={() => manualScroll("right")}
              className="absolute -right-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow-lg text-gray-600 hover:text-blue-600 transition-colors duration-200 border border-gray-200 z-10"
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