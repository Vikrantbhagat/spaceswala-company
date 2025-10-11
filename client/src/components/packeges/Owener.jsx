import React from "react";

const OwnerHeader = () => (
  <header className="absolute top-0 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
    <div className="flex items-center space-x-2">
      <span className="text-2xl font-black text-white">HOUSING.COM</span>
    </div>
    {/* Buttons removed */}
  </header>
);

export default function OwnerPage() {
  return (
    <div className="bg-indigo-900 text-gray-900 font-sans">
      <section className="relative h-[70vh] overflow-hidden">
        <OwnerHeader />

        {/* Hero Background: Vecteezy blue linear blurred gradient */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://static.vecteezy.com/system/resources/previews/003/031/764/original/blue-wide-background-with-linear-blurred-gradient-free-vector.jpg')",
          }}
        ></div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/80 via-indigo-900/60 to-transparent"></div>

        {/* Hero Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto flex items-center px-6 md:px-12">
          <div className="max-w-2xl text-left">
            <h5 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-snug">
              Your Property, Your Way – Sell or Rent Easily{" "}
              <span className="relative">
                with Spaceswala.com
                <span className="absolute left-0 right-0 bottom-0 h-1 bg-yellow-400 -mb-1"></span>
              </span>
            </h5>

            <p className="text-base md:text-lg text-gray-200 mb-8 leading-relaxed">
              India's trusted platform to connect with genuine buyers and renters — 
              showcase your property with ease, reach millions, and get faster responses.
            </p>

            <button className="px-6 py-2 bg-white text-indigo-800 font-semibold rounded-lg shadow-xl text-base hover:bg-gray-100 transition duration-300">
              Explore Owner Plans
            </button>
          </div>
        </div>
      </section>

      
    </div>
  );
}
