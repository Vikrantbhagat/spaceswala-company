import React from 'react';
import { ArrowRight } from 'lucide-react';
// Imports for other sections (assuming they exist)
import TestimonialsSection from './TestimonialsSection';
import ServicesSection from './ServicesSection';
import GallerySection from './GallerySection';
import DesignProcessSection from './DesignProcessSection';
import WhyChooseUsSection from './WhyChooseUsSection';

// Custom CSS for the fade-in effect
const fadeInStyle = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fadeIn 1.2s ease-out forwards;
    opacity: 0; /* Start invisible */
  }
`;

const InteriorDesign = () => {
  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* Inject custom styles for the animation */}
      <style>{fadeInStyle}</style>

      {/* A. Enhanced Hero/Banner Section */}
      <div className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10"></div>
        <img
          src="https://i.pinimg.com/1200x/a6/44/34/a644347405e9e84ba8f19fb5145353b7.jpg"
          alt="Modern interior design with ample light"
          className="absolute inset-0 w-full h-full object-cover transform scale-105"
        />
        
        {/* ADDED: animate-fade-in class to the content container */}
        <div className="relative z-20 text-white max-w-4xl p-6 animate-fade-in"> 
          
          {/* UPDATED TITLE */}
          <h1 className="text-5xl md:text-7xl font-light mb-6 leading-tight 
                       transform hover:scale-[1.02] transition-transform duration-500"
          >
            Home Interior Design 
            <span className="text-orange-400 block sm:inline-block mt-2 sm:mt-0 ml-0 sm:ml-4">
              by Spacewala
            </span>
          </h1>

          {/* Subtitle - Kept at font-normal */}
          <p className="text-xl md:text-2xl mb-8 font-normal max-w-2xl mx-auto leading-relaxed">
            Maximizing Every Square Foot with Smart, Value-Driven Interior Design Solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             {/* CTA buttons removed previously */}
          </div>
        </div>
        
        {/* Scroll indicator REMOVED FROM HERE */}
      </div>
      {/* End of A. Enhanced Hero/Banner Section */}

      {/* --- */}

      {/* C. Why Choose Us Section */}
      <WhyChooseUsSection />

      
      {/* F. Design Process Section */}
      <DesignProcessSection />

      {/* D. Services Section */}
      <ServicesSection />

      {/* E. Gallery Section */}
      <GallerySection />


      {/* G. Testimonials Section */}
      <TestimonialsSection />

      {/* H. Final Enhanced CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-orange-500 to-orange-600 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl md:text-2xl font-normal mb-8 text-orange-100 max-w-2xl mx-auto">
            Let's create your perfect space together. Schedule your free consultation today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-orange-600 hover:bg-gray-100 font-medium py-4 px-10 rounded-lg text-xl shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center">
              Book Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 font-medium py-4 px-8 rounded-lg text-xl backdrop-blur-sm transition-all duration-300">
              Call Us: +91 (555) 123-4567
            </button>
          </div>
          <p className="mt-6 text-orange-200 text-sm font-normal">
            No commitment required • 30-minute consultation • Free design estimate
          </p>
        </div>
      </section>
    </div>
  );
};

export default InteriorDesign;