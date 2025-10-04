import React, { useState } from "react";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowRight,
  UserCheck,
  PlayCircle, // Icon for video
} from "lucide-react";

// Mock data with more properties
const mockProperties = [
    { id: 1, title: "The Zenith Penthouse", location: "Mumbai, Bandra West", price: "₹ 7.8 Cr", type: "Premium Apt", 
      image: "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1600", 
      beds: 4, baths: 4, area: "4500 sqft" },
    { id: 2, title: "Lakeside Eco Retreat", location: "Bangalore, Sarjapur Road", price: "₹ 3.1 Cr", type: "Farm Villa",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600", 
      beds: 5, baths: 5, area: "6200 sqft" },
    { id: 3, title: "Prime Commercial Land", location: "Gurgaon, Cyber Hub Zone", price: "₹ 15.0 Cr", type: "Investment",
      image: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=1600", 
      beds: 0, baths: 0, area: "10,000 sqft" },
    { id: 4, title: "Skyline Studio Loft", location: "Pune, Koregaon Park", price: "₹ 1.2 Cr", type: "Studio Loft", 
      image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1600",
      beds: 1, baths: 1, area: "800 sqft" },
    { id: 5, title: "Heritage Townhouse", location: "Kolkata, Alipore", price: "₹ 5.5 Cr", type: "Townhouse", 
      image: "https://images.unsplash.com/photo-1512917774080-9991f803c737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTUyNTZ8MHwxfHNlYXJjaHwxfHx0b3duaG91c2V8ZW58MHx8fHwxNzEyNzQ4NjUxfDA&ixlib=rb-4.0.3&q=80&w=1080",
      beds: 6, baths: 5, area: "7000 sqft" },
    { id: 6, title: "Coastal Beachfront Plot", location: "Goa, Candolim Beach", price: "₹ 9.5 Cr", type: "Land Plot", 
      image: "https://images.unsplash.com/photo-1510414986387-a2f647900b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTUyNTZ8MHwxfHNlYXJjaHwxfHxiZWFjaGZybnQlMjBwbG90fGVufDB8fHx8MTcxMjc0ODcwMXww&ixlib=rb-4.0.3&q=80&w=1080",
      beds: 0, baths: 0, area: "12,000 sqft" },
];

// New color palette: Warm Gold/Orange for a luxurious feel
const PRIMARY_COLOR_CLASSES = "text-amber-500";
const PRIMARY_BG_CLASSES = "bg-amber-500 hover:bg-amber-600";
const PRIMARY_TEXT_CLASSES = "text-gray-900"; // Text color used on primary background

/**
 * PropertyCard component with innovative details overlay on hover.
 */
const PropertyCard = ({ property, index }) => (
  <div
    key={property.id}
    style={{ transitionDelay: `${index * 75}ms` }}
    // Card styling: Increased shadow, dark mode details
    className="bg-gray-100 rounded-3xl overflow-hidden shadow-2xl group 
              hover:shadow-amber-500/50 hover:scale-[1.02] 
              transition-all duration-700 cursor-pointer 
              opacity-0 animate-fadeIn relative"
  >
    {/* Property Image Container */}
    <div className="relative overflow-hidden">
        <img 
            src={property.image} 
            alt={property.title} 
            // NOTE: Image height reduced from h-96 to h-72
            className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" 
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/1F2937/FCD34D?text=Image+Unavailable"; }}
        />
        
        {/* Always Visible Price & Type Badge */}
        <div className="absolute top-0 inset-x-0 flex justify-between p-6">
            <span className="text-3xl font-extrabold text-white drop-shadow-lg">{property.price}</span>
            <span className={`text-sm font-semibold px-4 py-1 rounded-full ${PRIMARY_BG_CLASSES} text-white shadow-md`}>{property.type}</span>
        </div>

        {/* DETAILS OVERLAY (The Animation) */}
        <div 
          // Changed background to light gray/transparent and updated internal text colors
          className="absolute inset-x-0 bottom-0 bg-gray-100/90 backdrop-blur-sm p-6 
                      transform translate-y-full group-hover:translate-y-0 
                      transition-transform duration-500 ease-in-out"
        >
          {/* NOTE: Title text size reduced from text-3xl to text-2xl */}
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{property.title}</h3>
          <p className="text-md text-gray-600 flex items-center mb-4">
            <MapPin size={18} className="mr-2 text-amber-500" />
            {property.location}
          </p>
          
          {/* Specs */}
          <div className="flex items-center gap-6 text-base text-gray-800 pt-4 border-t border-gray-300">
            {property.beds > 0 && (
                <span className="flex items-center gap-2">
                    <BedDouble size={20} className={PRIMARY_COLOR_CLASSES} /> {property.beds} Beds
                </span>
            )}
            {property.baths > 0 && (
                <span className="flex items-center gap-2">
                    <Bath size={20} className={PRIMARY_COLOR_CLASSES} /> {property.baths} Baths
                </span>
            )}
            <span className="flex items-center gap-2 text-gray-600">
                <Ruler size={20} className="text-gray-500" /> {property.area}
            </span>
          </div>
          
          <button 
            onClick={() => console.log(`Viewing details for ${property.title}`)}
            className={`mt-6 w-full py-3 rounded-xl font-bold text-lg ${PRIMARY_TEXT_CLASSES} ${PRIMARY_BG_CLASSES} transition duration-300`}
          >
            Request Brochure
          </button>
        </div>
    </div>
  </div>
);

/**
 * VideoHighlightCard component for engaging content.
 */
const VideoHighlightCard = () => (
    <div 
        className="lg:col-span-2 bg-gray-100 rounded-3xl overflow-hidden shadow-2xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-700 opacity-0 animate-fadeIn"
        style={{ transitionDelay: '300ms' }}
    >
        <div className="relative w-full h-full min-h-[300px]">
            {/* Using a placeholder cover for the virtual tour */}
            <div className="absolute inset-0 bg-cover bg-center flex flex-col items-center justify-center p-6 text-center"
                 style={{ backgroundImage: "url(https://placehold.co/800x450/1F2937/FCD34D?text=Exclusive+Virtual+Tour)",
                          backgroundSize: 'cover', backgroundRepeat: 'no-repeat'
                        }}
            >
                <PlayCircle size={80} className="text-amber-500/80 hover:text-amber-500 transition-colors duration-300 cursor-pointer drop-shadow-lg" 
                            onClick={() => console.log('Playing Virtual Tour')} />
                <h3 className="text-3xl font-extrabold text-white mt-4 drop-shadow-xl">Exclusive Virtual Tour</h3>
                <p className="text-gray-200 mt-2">Walk through the property from anywhere in the world.</p>
            </div>
        </div>
    </div>
);

/**
 * Agent Feature Card - integrated into the main grid.
 */
const AgentFeatureCard = () => (
    <div className="bg-amber-500/10 rounded-3xl p-8 flex flex-col justify-between shadow-xl border border-amber-500/20 opacity-0 animate-fadeIn"
         style={{ transitionDelay: '400ms' }}
    >
        <div className="text-center">
            <UserCheck size={48} className="text-amber-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-2">
                Meet Your Expert
            </h3>
            <p className="text-gray-400 text-sm">
                Connect with **Anya Sharma**, our top luxury advisor, for personalized insights and exclusive off-market listings.
            </p>
            <div className="mt-6">
                {/* Agent Profile Mock */}
                <div className="w-20 h-20 bg-gray-700 rounded-full mx-auto mb-3 border-4 border-amber-500/50" 
                        style={{backgroundImage: "url(https://placehold.co/80x80/292524/ffffff?text=AS)", backgroundSize: 'cover'}}>
                </div>
                <p className="text-white font-semibold">Anya Sharma</p>
                <p className="text-amber-500 text-xs">Principal Broker</p>
            </div>
        </div>
        
        <button 
            onClick={() => console.log('CTA: Connect with Agent')}
            className={`mt-8 w-full py-3 rounded-full font-bold text-lg ${PRIMARY_TEXT_CLASSES} ${PRIMARY_BG_CLASSES} transition duration-300 transform hover:scale-[1.02]`}
        >
            Book Consultation
        </button>
    </div>
);

/**
 * New TopVideoBanner component for the full-width landscape video.
 */
const TopVideoBanner = () => (
    <div className="w-full mb-16 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/30 opacity-0 animate-fadeIn"
         style={{ transitionDelay: '0ms' }}>
        <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-cover max-h-[500px]"
            // Using a placeholder video URL (replace with actual asset)
            poster="https://placehold.co/1920x500/1F2937/FCD34D?text=Loading+Virtual+Showcase"
        >
            {/* Using a generic high-quality video for demonstration */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-city-view-at-night-28080-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    </div>
);


// Main Component
export default function App() { 
    
    // Split properties for a balanced 3-column grid arrangement
    const propertiesGroup1 = mockProperties.slice(0, 3); // Top row
    const propertiesGroup2 = mockProperties.slice(3);    // Bottom row (3 properties)

    return (
        <section
            // Dark background for a premium, contrasting look
            className="w-full min-h-screen bg-gray-900 py-24 scroll-mt-20 flex flex-col justify-center items-center relative"
        >
            {/* Custom keyframes for load animation and attractive background detail */}
            <style jsx="true">{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-out forwards;
                }
                
                /* Subtle background animation */
                @keyframes backgroundPan {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                .animated-bg {
                    /* Dark gradient with subtle amber hints */
                    background-image: linear-gradient(135deg, #1f2937, #111827, #374151);
                    background-size: 400% 400%;
                    animation: backgroundPan 30s ease infinite;
                }
            `}</style>
            
            {/* Animated Background Layer */}
            <div className="absolute inset-0 animated-bg" />
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm" />


            {/* Main Content Container */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
                
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-3 text-white">
                        Signature <span className={PRIMARY_COLOR_CLASSES}>Portfolio</span>
                    </h2>
                    <p className="text-lg text-gray-400 mb-12 text-center max-w-4xl mx-auto">
                        Discover our hand-picked selection of luxury estates, investment plots, and commercial opportunities with integrated expert support.
                    </p>
                </div>
                
                {/* NEW: Landscape Video Banner */}
                <TopVideoBanner /> 

                {/* Main Content Grid: 3-column Layout */}
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
                    
                    {/* Row 1 Properties (3 cards) */}
                    {propertiesGroup1.map((property, index) => (
                        <PropertyCard key={property.id} property={property} index={index} />
                    ))}

                    {/* Video Highlight Card (Spans two columns for prominence on medium/large screens) */}
                    <div className="md:col-span-2 lg:col-span-2">
                         <VideoHighlightCard />
                    </div>

                    {/* Featured Agent Card (1 column) */}
                    <AgentFeatureCard />

                    {/* Row 2 Properties (Remaining 3 cards) */}
                    {propertiesGroup2.map((property, index) => (
                        // Continue the delay index count
                        <PropertyCard key={property.id} property={property} index={index + propertiesGroup1.length} />
                    ))}
                </div>
                
                {/* Central CTA Area */}
                <div className="text-center mt-20 pt-10 border-t border-gray-700 relative z-10">
                    <button 
                        onClick={() => console.log('CTA: View All Listings')}
                        className={`inline-flex items-center gap-3 px-12 py-4 rounded-full font-bold text-xl 
                                    ${PRIMARY_TEXT_CLASSES} ${PRIMARY_BG_CLASSES} shadow-xl shadow-amber-500/40 
                                    transform hover:scale-[1.03] transition-all duration-300`}
                    >
                        View All Listings <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}
