import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, CheckCircle, Clock, FileText, UserCheck } from "lucide-react";

// Placeholder video URL for the first slide (representing real estate/cityscape)
const VIDEO_URL = "https://cdn.coverr.co/videos/coverr-busy-city-road-traffic-at-night-5942/1080p.mp4"; // Using a placeholder URL

// The data structure defining the features, now using Lucide icons instead of emojis
const innovativeFeatures = [
  { title: "Verified Listings", description: "All properties are verified by our team for complete transparency.", color: "bg-blue-600", icon: <CheckCircle size={48} /> },
  { title: "Instant Support", description: "Get 24/7 assistance for queries and property guidance.", color: "bg-green-600", icon: <Clock size={48} /> },
  { title: "Easy Documentation", description: "Hassle-free property documentation and registration support.", color: "bg-purple-600", icon: <FileText size={48} /> },
  { title: "Trusted Agents", description: "Work with certified and trusted real estate agents.", color: "bg-yellow-500", icon: <UserCheck size={48} /> },
];

/**
 * Component for displaying a single feature slide with an entrance animation.
 * The animation (slide-up and fade-in) is triggered by the parent component changing the 'key'.
 */
const FeatureSlide = ({ feature }) => {
    // The animation is handled by these classes which apply instantly on component mount/remount (via key change)
    // and transition over 1 second.
    const IconComponent = feature.icon;

    return (
        <div 
            // Initial state (opacity-0, translate-y-10) -> Final state (opacity-100, translate-y-0)
            className={`flex flex-col items-center justify-center p-10 transition-all duration-1000 ease-out 
                        opacity-0 animate-slide-in transform`}
            style={{
                // Custom animation definition using CSS properties for smooth, controlled motion
                animation: 'slideInFade 1.0s forwards',
                animationDelay: '0.1s' 
            }}
        >
            {/* Icon Circle */}
            <div className={`text-white ${feature.color} rounded-full p-8 mb-8 shadow-2xl`}>
                {IconComponent}
            </div>

            {/* Title */}
            <h3 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
                {feature.title}
            </h3>
            
            {/* Description */}
            <p className="text-xl text-gray-300 max-w-lg mx-auto leading-relaxed">
                {feature.description}
            </p>
        </div>
    );
};


const AnimatedFeatureShowcase = React.forwardRef((props, ref) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % innovativeFeatures.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + innovativeFeatures.length) % innovativeFeatures.length);
    };

    // Auto-advance mechanism (runs every 5 seconds)
    useEffect(() => {
        const interval = setInterval(nextSlide, 5000); 
        return () => clearInterval(interval);
    }, []); 

    // Determine if the current slide should show the video background
    const showVideoBackground = activeIndex === 0;

    return (
        <section
            ref={ref}
            // Full screen container with dark, immersive background
            className="relative w-full min-h-screen bg-gray-900 flex flex-col items-center justify-center scroll-mt-20 overflow-hidden"
        >
            {/* Custom CSS for the animation (defined inline for single-file mandate) */}
            <style jsx="true">{`
                @keyframes slideInFade {
                    0% {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* CSS for video background to ensure it covers the area */
                .video-bg {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transform: translate(-50%, -50%);
                    min-width: 100%;
                    min-height: 100%;
                }
            `}</style>

            {/* Conditional Video Background and Overlay */}
            {showVideoBackground ? (
                <>
                    {/* Video Element: Full screen, looping, auto-playing, muted */}
                    <video 
                        className="video-bg z-0 transition-opacity duration-1000"
                        src={VIDEO_URL}
                        loop
                        autoPlay
                        muted
                        playsInline // Important for mobile devices
                    />
                    {/* Darker Overlay for Video Background to ensure text readability */}
                    <div className="absolute inset-0 bg-black/70 z-0 transition-opacity duration-1000"></div>
                </>
            ) : (
                /* Default subtle dark blue gradient background for other slides */
                <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-sm z-0 transition-opacity duration-1000"></div>
            )}


            <div className="relative z-10 text-center p-6 sm:p-12 w-full max-w-5xl">
                
                {/* Global Title */}
                <h2 className="text-4xl sm:text-6xl font-black text-white mb-16 uppercase tracking-wider drop-shadow-2xl">
                    Why Choose <span className="text-blue-500">Spaceswala</span>
                </h2>
                
                {/* Animated Feature Content */}
                {/* The 'key' prop forces React to destroy and re-create the FeatureSlide component 
                    every time the activeIndex changes, restarting the CSS animation. */}
                <div key={activeIndex} className="min-h-[300px] flex items-center justify-center">
                    <FeatureSlide 
                        feature={innovativeFeatures[activeIndex]} 
                    />
                </div>

                {/* Navigation Arrows */}
                <button 
                    onClick={prevSlide}
                    aria-label="Previous Feature"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/10 text-white rounded-full 
                               hover:bg-white/30 transition-colors duration-300 hidden md:block"
                >
                    <ChevronLeft size={32} />
                </button>

                <button 
                    onClick={nextSlide}
                    aria-label="Next Feature"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/10 text-white rounded-full 
                               hover:bg-white/30 transition-colors duration-300 hidden md:block"
                >
                    <ChevronRight size={32} />
                </button>
            </div>

            {/* Navigation Dots */}
            <div className="relative z-10 flex space-x-3 mt-12">
                {innovativeFeatures.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Go to feature ${index + 1}`}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === activeIndex ? "bg-blue-500 w-8" : "bg-gray-600 hover:bg-gray-400"
                        }`}
                    ></button>
                ))}
            </div>
        </section>
    );
});

export default AnimatedFeatureShowcase;
