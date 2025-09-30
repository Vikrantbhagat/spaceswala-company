import React, { useState } from "react";

// --- Data ---
const heroBackgrounds = {
  buy: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
  rent: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
  sell: "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
};

// --- Dependency Component: SearchBar ---
const SearchBar = ({ placeholder }) => (
  <div className="flex w-full bg-white rounded-full shadow-2xl p-2">
    <input
      type="text"
      placeholder={placeholder}
      className="flex-grow p-3 rounded-l-full focus:outline-none text-gray-800 text-sm sm:text-base"
    />
    <button className="bg-blue-600 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-blue-700 transition duration-300 text-sm sm:text-base">
      Search
    </button>
  </div>
);

// --- The HomeHero Component ---
const HomeHero = React.forwardRef((props, ref) => {
  const [selectedType, setSelectedType] = useState("buy");

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex flex-col items-center justify-center text-center bg-cover bg-center scroll-mt-20 transition-all duration-500"
      style={{ backgroundImage: `url(${heroBackgrounds[selectedType]})` }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-8 md:px-12 flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
          Find Your <span className="text-blue-400">Perfect Home</span>
        </h1>

        {/* Subtitle */}
        <p className="text-white text-base sm:text-lg md:text-xl max-w-xl sm:max-w-2xl mb-6 sm:mb-8 px-2">
          Discover properties for buying, renting, or selling across India.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-8 p-1 bg-white/10 rounded-full backdrop-blur-sm shadow-md">
          {["buy", "rent", "sell"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 sm:px-6 py-2 rounded-full font-semibold transition-all duration-300 capitalize text-xs sm:text-sm md:text-base ${
                selectedType === type
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-transparent text-white/80 hover:bg-white/20"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl">
          <SearchBar placeholder={`Search for ${selectedType} properties...`} />
        </div>
      </div>
    </section>
  );
});

export default HomeHero;
