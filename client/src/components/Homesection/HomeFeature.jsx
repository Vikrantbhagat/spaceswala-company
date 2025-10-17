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
    <section className="w-full max-w-7xl mx-auto flex justify-center items-center px-6 py-10 bg-gray-50 relative">
      <button
        onClick={prevSlide}
        className="bg-white border border-gray-300 hover:bg-amber-100 text-gray-800 h-12 w-12 flex items-center justify-center shadow-md transition z-20 mr-4 rounded-md"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="relative w-full h-[600px] overflow-hidden shadow-xl bg-black border border-gray-300 rounded-md">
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
              className="w-full h-full object-cover brightness-[0.85]"
            />

            <div className="absolute bottom-5 right-5 bg-white/95 border border-gray-400 p-5 max-w-md rounded-md shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {property.title}
              </h3>
              <div className="flex items-center text-gray-600 mb-2 text-base">
                <MapPin className="w-5 h-5 text-amber-500 mr-2" />
                {property.location}
              </div>
              <p className="text-gray-700 italic text-base leading-relaxed">
                “{property.quote}”
              </p>
            </div>
          </div>
        ))}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {allProperties.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === i ? "bg-amber-500 w-5" : "bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={nextSlide}
        className="bg-white border border-gray-300 hover:bg-amber-100 text-gray-800 h-12 w-12 flex items-center justify-center shadow-md transition z-20 ml-4 rounded-md"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
};

export default CompactPropertyShowcase;
