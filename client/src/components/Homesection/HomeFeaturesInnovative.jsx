import React from "react";

// The data structure defining the features.
const innovativeFeatures = [
  { title: "Verified Listings", description: "All properties are verified by our team for complete transparency.", color: "bg-blue-600", icon: "🏠" },
  { title: "Instant Support", description: "Get 24/7 assistance for queries and property guidance.", color: "bg-green-600", icon: "💬" },
  { title: "Easy Documentation", description: "Hassle-free property documentation and registration support.", color: "bg-purple-600", icon: "📄" },
  { title: "Trusted Agents", description: "Work with certified and trusted real estate agents.", color: "bg-yellow-500", icon: "👨‍💼" },
];

// HomeFeaturesInnovative component is designed to showcase key selling points.
const HomeFeaturesInnovative = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      // Full width, minimum full screen height, and centered content.
      className="w-full bg-gray-100 py-16 rounded-2xl shadow-lg scroll-mt-20 min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12 text-center">Why Choose Spaceswala</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Mapping over features to display them in responsive cards */}
          {innovativeFeatures.map((feature, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl 
                         shadow-lg border-b-4 border-transparent 
                         hover:border-blue-600 transition-all duration-300 
                         hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
            >
              {/* Feature Icon */}
              <div className={`text-5xl mb-4 rounded-full w-16 h-16 flex items-center justify-center text-white ${feature.color}`}>
                {feature.icon}
              </div>
              
              {/* Feature Title */}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              
              {/* Feature Description (Using <p> instead of imported TypographyP for single-file compatibility) */}
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default HomeFeaturesInnovative;
