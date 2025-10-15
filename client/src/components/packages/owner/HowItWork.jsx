import React from "react";

const HowItWorksSection = () => {
  const steps = [
    {
      step: 1,
      title: "Upload your property",
      description: "Provide your personal details, property details, and pricing information to post your property ad online.",
      color: "text-purple-600",
      imageComponent: (
        <div className="relative flex items-center justify-center w-full h-24 mb-4">
          <svg className="absolute w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="10" y="70" className="fill-current text-purple-100 text-[100px] font-extrabold select-none">1</text>
            <rect x="50" y="20" width="140" height="70" rx="5" fill="#ffffff" stroke="#9333ea" strokeWidth="2"/>
            <rect x="55" y="25" width="130" height="45" fill="#f0f0f0"/>
            <rect x="50" y="85" width="140" height="5" rx="2" fill="#9333ea" opacity="0.5"/>
            <path d="M100 30 L115 45 L115 60 L85 60 L85 45 Z" fill="#b197fc"/>
            <path d="M115 45 L100 30 L85 45" stroke="#9333ea" strokeWidth="1.5" fill="none"/>
            <rect x="95" y="50" width="10" height="10" fill="#6b46c1"/>
            <rect x="100" y="65" width="60" height="15" rx="7.5" fill="#34d399"/>
            <text x="115" y="75" fontSize="8" fill="#ffffff" fontWeight="bold" textAnchor="middle">Post Property</text>
            <circle cx="65" cy="25" r="5" fill="#e0e7ff"/>
            <circle cx="70" cy="22" r="3" fill="#e0e7ff"/>
            <circle cx="170" cy="30" r="5" fill="#e0e7ff"/>
            <circle cx="175" cy="27" r="3" fill="#e0e7ff"/>
          </svg>
        </div>
      ),
    },
    {
      step: 2,
      title: "Choose a package",
      description: "Select a package that best suits your needs. Each package offers different features and benefits to help you reach potential buyers or renters.",
      color: "text-indigo-600",
      imageComponent: (
        <div className="relative flex items-center justify-center w-full h-24 mb-4">
          <svg className="absolute w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="10" y="70" className="fill-current text-indigo-100 text-[100px] font-extrabold select-none">2</text>
            <rect x="70" y="30" width="60" height="50" rx="5" fill="#6b46c1"/>
            <rect x="78" y="38" width="44" height="4" rx="1" fill="#805ad5"/>
            <rect x="78" y="46" width="30" height="4" rx="1" fill="#805ad5"/>
            <rect x="78" y="54" width="44" height="4" rx="1" fill="#805ad5"/>
            <rect x="78" y="62" width="35" height="4" rx="1" fill="#805ad5"/>
            <circle cx="100" cy="74" r="8" fill="#34d399"/>
            <path d="M97 74 L99 76 L103 72" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
            <rect x="55" y="35" width="60" height="50" rx="5" fill="#6b46c1" opacity="0.3"/>
            <rect x="85" y="25" width="60" height="50" rx="5" fill="#6b46c1" opacity="0.3"/>
          </svg>
        </div>
      ),
    },
    {
      step: 3,
      title: "Property gets promoted to get unlimited enquiries",
      description: "Housing makes it easy to reach the right tenants and buyers, finding you the perfect match through targeted promotion and qualified enquiries.",
      color: "text-green-600",
      imageComponent: (
        <div className="relative flex items-center justify-center w-full h-24 mb-4">
          <svg className="absolute w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="10" y="70" className="fill-current text-green-100 text-[100px] font-extrabold select-none">3</text>
            <rect x="50" y="20" width="140" height="70" rx="5" fill="#ffffff" stroke="#10b981" strokeWidth="2"/>
            <rect x="55" y="25" width="130" height="45" fill="#f0f0f0"/>
            <rect x="50" y="85" width="140" height="5" rx="2" fill="#10b981" opacity="0.5"/>
            <path d="M100 30 L115 45 L115 60 L85 60 L85 45 Z" fill="#a7f3d0"/>
            <path d="M115 45 L100 30 L85 45" stroke="#10b981" strokeWidth="1.5" fill="none"/>
            <rect x="95" y="50" width="10" height="10" fill="#059669"/>
            <circle cx="160" cy="35" r="15" fill="#34d399"/>
            <path d="M160 30 C162 30 163 31 163 33 L163 36 C163 38 162 39 160 39 L157 39 C155 39 154 38 154 36 L154 33 C154 31 155 30 157 30 L160 30 Z" fill="#ffffff"/>
            <path d="M157 39 C157 41 160 41 160 39" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="160" cy="42" r="2" fill="#ffffff"/>
          </svg>
        </div>
      ),
    },
    {
      step: 4,
      title: "Dedicated RM filters out only the best suited enquiries for you",
      description: "Our Relationship Manager personally contacts potential tenants or buyers on your behalf. Sit back, relax, and trust them to handle everything smoothly. (For Assisted Packages Only)",
      color: "text-pink-600",
      imageComponent: (
        <div className="relative flex items-center justify-center w-full h-24 mb-4">
          <svg className="absolute w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="10" y="70" className="fill-current text-pink-100 text-[100px] font-extrabold select-none">4</text>
            <rect x="50" y="20" width="140" height="70" rx="5" fill="#ffffff" stroke="#ec4899" strokeWidth="2"/>
            <rect x="55" y="25" width="130" height="45" fill="#f0f0f0"/>
            <rect x="50" y="85" width="140" height="5" rx="2" fill="#ec4899" opacity="0.5"/>
            <circle cx="100" cy="45" r="15" fill="#805ad5"/>
            <path d="M90 55 C90 65 110 65 110 55" fill="#805ad5"/>
            <circle cx="100" cy="40" r="5" fill="#fbd38d"/>
            <rect x="98" y="42" width="4" height="1" fill="#333"/>
            <circle cx="97" cy="38" r="1" fill="#333"/>
            <circle cx="103" cy="38" r="1" fill="#333"/>
            <rect x="95" y="45" width="10" height="5" fill="#ffffff" rx="1"/>
            <rect x="97" y="45" width="6" height="3" fill="#805ad5"/>
            <path d="M90 35 C85 30 85 20 95 20" stroke="#805ad5" strokeWidth="2" fill="none"/>
            <circle cx="95" cy="20" r="2" fill="#805ad5"/>
            <path d="M160 30 L165 35 L165 40 L155 40 L155 35 Z" fill="#fda4af"/>
            <path d="M165 35 L160 30 L155 35" stroke="#ec4899" strokeWidth="1" fill="none"/>
            <rect x="159" y="37" width="2" height="3" fill="#be185d"/>
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="py-20 bg-gray-50 font-sans border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="text-xs font-bold tracking-widest uppercase text-center text-gray-500 mb-2">
          HOW IT WORKS
        </h2>
        <p className="text-4xl font-extrabold text-center text-gray-900 mb-16">
          4 easy steps to list & promote your properties
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step) => (
            <div key={step.step} className="flex flex-col items-center p-4 text-center">
              {step.imageComponent}
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-base">{step.description}</p>
              {step.step === 4 && (
                <span className="mt-4 inline-block bg-purple-100 text-purple-600 text-xs font-bold px-3 py-1 rounded-full">
                  For Assisted Packages Only
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-purple-600 text-white px-8 py-3 font-bold rounded-xl shadow-lg hover:bg-purple-700 transition duration-200 transform hover:scale-[1.02]">
            Start Listing Your Property Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
