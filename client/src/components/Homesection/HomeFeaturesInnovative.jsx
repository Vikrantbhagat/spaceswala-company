import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, CheckCircle, Clock, FileText, UserCheck } from "lucide-react";

// Placeholder video URL for the first slide (representing real estate/cityscape)
const VIDEO_URL = "https://cdn.coverr.co/videos/coverr-busy-city-road-traffic-at-night-5942/1080p.mp4"; 

// Data structure remains the same, but colors are updated to be more premium
const innovativeFeatures = [
    { title: "Verified Listings", description: "All properties are verified by our team for complete transparency and peace of mind.", color: "text-blue-500", icon: <CheckCircle size={36} /> },
    { title: "Instant Support", description: "Access dedicated 24/7 assistance from our specialists for all your property queries.", color: "text-green-500", icon: <Clock size={36} /> },
    { title: "Seamless Documentation", description: "Experience hassle-free property documentation, registration, and legal support.", color: "text-purple-500", icon: <FileText size={36} /> },
    { title: "Certified Agents", description: "Partner with certified and highly experienced real estate professionals.", color: "text-amber-500", icon: <UserCheck size={36} /> },
];

/**
 * Component for displaying a single feature slide with a subtle entrance animation.
 */
const FeatureSlide = ({ feature }) => {
    return (
        <div 
            // Apply subtle animation trigger via key change
            key={feature.title} 
            className={`flex flex-col items-center justify-center p-6 sm:p-10 transition-all duration-1000 ease-out`}
            style={{
                // Use a standard CSS animation for smooth fade-in and subtle lift
                animation: 'slideInFade 1.0s forwards',
                animationDelay: '0.1s' 
            }}
        >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-2xl max-w-2xl w-full">
                
                {/* Icon Circle */}
                <div className={`p-4 mb-6 rounded-full inline-flex ${feature.color} ring-2 ring-white/20`}>
                    {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3 drop-shadow-md">
                    {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-lg text-gray-200 leading-normal">
                    {feature.description}
                </p>
            </div>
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

    const showVideoBackground = activeIndex === 0;

    return (
        <section
            ref={ref}
            // Use a dark, elegant background (deep slate gray/navy)
            className="relative w-full min-h-screen bg-slate-900 flex flex-col items-center justify-center scroll-mt-20 overflow-hidden text-white"
        >
            {/* Custom CSS for the animation (standard practice for unique animations) */}
            <style jsx="true">{`
                @keyframes slideInFade {
                    0% { opacity: 0; transform: translateY(40px); }
                    100% { opacity: 1; transform: translateY(0); }
                }

                /* Standard CSS for video background to ensure it covers the area */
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

            {/* Conditional Video Background and Overlay (Using subtle frosting effect) */}
            {showVideoBackground && (
                <>
                    {/* Video Element */}
                    <video 
                        className="video-bg z-0 transition-opacity duration-1000"
                        src={VIDEO_URL}
                        loop
                        autoPlay
                        muted
                        playsInline
                    />
                    {/* Glassy/Frosted Overlay for Video Background - more classy than solid black */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-0 transition-opacity duration-1000"></div>
                </>
            )}
            
            {/* Dark gradient for non-video slides for smooth transition */}
            <div className={`absolute inset-0 z-0 transition-opacity duration-1000 ${showVideoBackground ? 'bg-black/20' : 'bg-slate-900/80'}`}></div>


            <div className="relative z-10 text-center p-4 sm:p-8 w-full max-w-6xl">
                
                {/* Global Title - Reduced size and emphasized brand name */}
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-12 sm:mb-16 tracking-tight drop-shadow-lg">
                    Experience the <span className="text-blue-400">Spaceswala</span> Advantage
                </h2>
                
                {/* Animated Feature Content - Key prop forces slide re-render and animation */}
                <div key={activeIndex} className="min-h-[250px] sm:min-h-[300px] flex items-center justify-center">
                    <FeatureSlide 
                        feature={innovativeFeatures[activeIndex]} 
                    />
                </div>

                {/* Navigation Arrows (Hidden on mobile for cleaner look) */}
                <button 
                    onClick={prevSlide}
                    aria-label="Previous Feature"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 text-white rounded-full 
                               hover:bg-white/30 transition-colors duration-300 hidden sm:block"
                >
                    <ChevronLeft size={28} />
                </button>

                <button 
                    onClick={nextSlide}
                    aria-label="Next Feature"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 text-white rounded-full 
                               hover:bg-white/30 transition-colors duration-300 hidden sm:block"
                >
                    <ChevronRight size={28} />
                </button>
            </div>

            {/* Navigation Dots (Always visible) */}
            <div className="relative z-10 flex space-x-3 mt-10 sm:mt-12">
                {innovativeFeatures.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Go to feature ${index + 1}`}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === activeIndex ? "bg-blue-400 w-8" : "bg-gray-600 hover:bg-gray-400"
                        }`}
                    ></button>
                ))}
            </div>
        </section>
    );
});

export default AnimatedFeatureShowcase;