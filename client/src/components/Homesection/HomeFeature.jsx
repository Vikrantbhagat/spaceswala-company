import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const allProperties = [
  {
    id: 1,
    image:
      "https://i.pinimg.com/1200x/d5/26/b0/d526b09b72d750051b32a74675b2358c.jpg",
    title: "Luxury Sea-View Penthouse",
    location: "Bandra, Mumbai",
    quote: "Experience sky-high living with breathtaking Arabian Sea views.",
  },
  {
    id: 2,
    image:
      "https://i.pinimg.com/1200x/08/a5/b1/08a5b18f03b8004b7cd6f41a4ec23448.jpg",
    title: "Gateway Residence, Colaba",
    location: "Colaba, Mumbai",
    quote: "A blend of heritage charm and contemporary luxury.",
  },
  {
    id: 3,
    image:
      "https://i.pinimg.com/1200x/83/d2/fb/83d2fb6e340805b873c599ce6632d8c6.jpg",
    title: "Smart Villa with Home Automation",
    location: "Whitefield, Bangalore",
    quote: "Redefining comfort with intelligent living spaces.",
  },
  {
    id: 4,
    image:
      "https://i.pinimg.com/1200x/36/25/32/362532bb87c0d9929703d8dd90ef752b.jpg",
    title: "Prestige Commercial Hub",
    location: "MG Road, Bangalore",
    quote: "Where innovation meets business excellence.",
  },
  {
    id: 5,
    image:
      "https://i.pinimg.com/736x/d5/26/b0/d526b09b72d750051b32a74675b2358c.jpg",
    title: "Premium Retail Space",
    location: "Noida, Delhi NCR",
    quote: "Prime retail destination for visionary brands.",
  },
];

const CompactPropertyShowcase = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % allProperties.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % allProperties.length);
  const prevSlide = () =>
    setIndex((prev) => (prev === 0 ? allProperties.length - 1 : prev - 1));

  return (
    <section className="flex justify-center items-center px-0 py-8 bg-gray-50 relative">
      {/* Left Button - next to image */}
      <button
        onClick={prevSlide}
        className="bg-white border border-gray-300 hover:bg-amber-100 text-gray-800 h-10 w-10 flex items-center justify-center shadow-md transition z-20 mr-2"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Image Container */}
      <div className="relative w-full max-w-5xl h-[420px] md:h-[480px] overflow-hidden shadow-lg bg-black border border-gray-300 rounded-md">
        {allProperties.map((property, i) => (
          <div
            key={property.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover brightness-[0.8]"
            />

            {/* Overlay Box */}
            <div className="absolute bottom-3 right-3 bg-white/90 border border-gray-400 p-4 max-w-sm rounded-md">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
                {property.title}
              </h3>
              <div className="flex items-center text-gray-600 mb-2 text-sm md:text-base">
                <MapPin className="w-4 h-4 text-amber-500 mr-1" />
                {property.location}
              </div>
              <p className="text-gray-700 italic text-sm md:text-base leading-relaxed">
                “{property.quote}”
              </p>
            </div>
          </div>
        ))}

        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {allProperties.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === i ? "bg-amber-500 w-4" : "bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Button - next to image */}
      <button
        onClick={nextSlide}
        className="bg-white border border-gray-300 hover:bg-amber-100 text-gray-800 h-10 w-10 flex items-center justify-center shadow-md transition z-20 ml-2"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
};

export default CompactPropertyShowcase;
