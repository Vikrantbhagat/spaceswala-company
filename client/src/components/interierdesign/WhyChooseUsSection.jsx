import React from 'react';
import { Users, FileText, Diamond } from 'lucide-react'; 

const WhyChooseUsSection = () => {
  const benefits = [
    {
      icon: Users,
      title_bold: "Verified Designers",
      title_light: "Handpicked, Experienced &",
      sub_text: "",
      icon_class: "bottom-4 right-4 h-16 w-16 text-cyan-400/40" // Slightly darker cyan for better visibility
    },
    {
      icon: FileText,
      title_bold: "Compare Quotes & Pay Right Price",
      title_light: "Assistance in understanding Quotations,",
      sub_text: "",
      icon_class: "bottom-4 right-4 h-12 w-12 text-blue-400/40" // Using a light blue for variety
    },
    {
      icon: Diamond,
      title_bold: "rewards worth ₹90K",
      title_light: "Exclusive discounts + Additional",
      sub_text: "Know More",
      icon_class: "bottom-4 right-4 h-16 w-16 text-orange-400/40" // Orange for the diamond to stand out
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50"> {/* Slightly off-white background for the section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Aligned Left */}
        <div className="mb-10 md:mb-16">
          <h2 className="text-4xl font-light text-gray-900">
            Why choose us?
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              // Updated Card Styling:
              // - Background gradient from light white to very light blue
              // - Subtle border, with a stronger border-bottom for accent
              // - Enhanced shadow and translate-y on hover for attraction
              className="relative p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl 
                         shadow-lg border border-gray-100 border-b-4 border-b-blue-200 
                         min-h-[160px] overflow-hidden 
                         hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-in-out"
            >
              <div className="relative z-10 pr-20"> 
                
                {/* Light Text/Title Line 1 */}
                {benefit.title_light && (
                  <p className="text-base text-gray-700 font-light leading-snug">
                    {benefit.title_light}
                  </p>
                )}
                
                {/* Bold Text/Title Line 2 (The main content point) */}
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                  {benefit.title_bold}
                </h3>
                
                {/* Optional "Know More" link for the 3rd card */}
                {benefit.sub_text && (
                  <a href="#" className="text-sm text-blue-600 font-bold inline-flex items-center mt-1 hover:underline">
                    {benefit.sub_text}
                  </a>
                )}
              </div>

              {/* Large, Faded Line-Art Icon in the corner */}
              <div className="absolute z-0" style={{ right: '1.5rem', bottom: '1rem' }}>
                <benefit.icon 
                  className={`absolute ${benefit.icon_class}`}
                  strokeWidth={1} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;