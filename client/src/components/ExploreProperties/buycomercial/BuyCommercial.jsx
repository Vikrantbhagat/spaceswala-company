import React from "react";
import { Link } from "react-router-dom";
import commercialData from "./CommercialData";

const BuyCommercial = () => {
  const defaultImageUrl =
    "https://img.freepik.com/free-vector/modern-office-building-flat-style_23-2147502524.jpg";

  return (
    <div className="mt-16">
      {/* ✅ Hero Section */}
      <section
        className="relative h-[50vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 font-['Outfit']">
            Spaceswala Commercial Properties
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-base font-light">
            Explore premium office spaces, shops, and showrooms available for sale in
            top commercial hubs. Discover your next business address with Spaceswala.
          </p>
        </div>
      </section>

      {/* ✅ Main Content */}
      <div className="max-w-7xl mx-auto mt-16 px-4 md:px-6">
        {/* Title Section */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
           Commercial Properties for Sale in Pimpri Chinchwad
        </h2>

        {/* Property Cards */}
        <div className="space-y-8">
          {commercialData.map((property) => {
            const imageUrl =
              property.image || property.images?.[0] || defaultImageUrl;

            return (
              <div
                key={property.id}
                className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col md:flex-row"
              >
                {/* ✅ Left - Image Section */}
                <div className="relative w-full md:w-1/3 group">
                  <div className="relative w-full h-52 sm:h-56 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={property.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = defaultImageUrl;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* ✅ Tag Badge */}
                    {property.tags?.length > 0 && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
                          {property.tags[0]}
                        </span>
                      </div>
                    )}

                    {/* ✅ Posted Date Badge */}
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                      Posted: {property.posted}
                    </span>
                  </div>
                </div>

                {/* ✅ Middle - Property Details */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/commercial/${property.id}`}
                      className="text-lg md:text-xl font-semibold text-blue-700 hover:underline"
                    >
                      {property.title}
                    </Link>

                    <p className="text-sm text-gray-600 mt-1">
                      Complex:{" "}
                      <span className="underline font-medium">
                        {property.complex}
                      </span>
                    </p>

                    {/* ✅ Property Info */}
                    <div className="flex flex-wrap gap-8 mt-4 text-sm text-gray-700">
                      <div>
                        <p className="font-semibold">CARPET AREA</p>
                        <p>{property.carpetArea}</p>
                      </div>
                      <div>
                        <p className="font-semibold">STATUS</p>
                        <p>{property.status}</p>
                      </div>
                      <div>
                        <p className="font-semibold">WASHROOM</p>
                        <p>{property.washroom}</p>
                      </div>
                    </div>

                    {/* ✅ Description */}
                    <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* ✅ View Details Button */}
                  <div className="mt-6">
                    <Link
                      to={`/commercial/${property.id}`}
                      className="text-red-600 font-semibold hover:underline text-sm"
                    >
                      ➜ View Property Details
                    </Link>
                  </div>
                </div>

                {/* ✅ Right - Price & Contact */}
                <div className="md:w-1/4 border-t md:border-t-0 md:border-l border-gray-200 flex flex-col items-center justify-center p-6 bg-gray-50">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {property.price}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {property.pricePerSqft}
                  </p>

                  <div className="flex flex-col gap-3 mt-6 w-full">
                    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-full w-full transition-all duration-200">
                      Contact Agent
                    </button>
                    <button className="border border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-semibold px-6 py-2 rounded-full w-full transition-all duration-200">
                      Get Phone No.
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BuyCommercial;
