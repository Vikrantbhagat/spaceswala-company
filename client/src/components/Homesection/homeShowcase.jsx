import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react'; // ChevronLeft and ChevronRight are no longer needed

// --- 1. Property Data ---
const PROPERTY_DATA = [
    {
        id: 1,
        image: "https://i.pinimg.com/1200x/b9/b2/1f/b9b21f27dd6bc357c2143713b9b0093b.jpg", // Image for Luxury Villa
        type: "Oceanfront Estate", // CHANGED
        address: "The Azure Estate", // UPDATED NAME
        subtitle: "Architectural design with stunning infinity pool", 
        specs: [
            { label: "Beds", value: "2" }, // UPDATED to 2
            { label: "Baths", value: "2" }, // UPDATED to 2
            { label: "Area", value: "1,500 SqFt" }, // UPDATED for realism
            { label: "Price", value: "₹ 5 Cr" }, // UPDATED to 5 Cr
        ],
        badges: ["Infinity Pool", "Gated Access", "Smart Home"],
    },
    {
        id: 2,
        image: "https://i.pinimg.com/1200x/14/e9/58/14e9589228777056baf1d4a72ca1cb3e.jpg", // Updated image for Family Home
        type: "Suburban Haven", // CHANGED FROM "Family Home"
        address: "Willow Creek Manor", // UPDATED NAME
        subtitle: "Warm traditional home with large family garden", 
        specs: [
            { label: "Beds", value: "4" },
            { label: "Baths", value: "3" }, // Slight change
            { label: "Area", value: "3,500 SqFt" }, // Slight change
            { label: "Price", value: "₹ 7.4 Cr" }, // Changed from $890K (approx)
        ],
        badges: ["Quiet Street", "Top School District", "Two-Car Garage"], // Updated
    },
    {
        id: 3,
        image: "https://i.pinimg.com/1200x/42/a8/bb/42a8bb16d1babbdfc7491adb51dcef38.jpg", // NEW IMAGE for Modern Condo (High-Rise)
        type: "Sky Tower Residence", // CHANGED FROM "Modern Condo"
        address: "Skyline Apex Loft", // UPDATED NAME
        subtitle: "Sleek Urban Loft with Panoramic Cityscape", // Updated to match high-rise image
        specs: [
            { label: "Beds", value: "1" }, // Changed to 1 bed, common for city lofts
            { label: "Baths", value: "1" }, // Changed to 1 bath
            { label: "Area", value: "950 SqFt" }, // Smaller size for urban loft
            { label: "Price", value: "₹ 75 Lakh" }, // Changed from $895K (approx)
        ],
        badges: ["Concierge", "City View", "Private Balcony"], // Updated badges
    },
    {
        id: 4,
        image: "https://i.pinimg.com/1200x/99/51/43/99514316becb49ed7b2ea57724c17536.jpg", // New image for Cabin
        type: "Alpine Chalet", // CHANGED FROM "Cabin"
        address: "Whisperwind Lodge", // UPDATED NAME
        subtitle: "Secluded Log Cabin by the forest edge", // Updated
        specs: [
            { label: "Beds", value: "3" },
            { label: "Baths", value: "2" },
            { label: "Area", value: "2,100 SqFt" },
            { label: "Price", value: "₹ 5.2 Cr" }, // Changed from $620K (approx)
        ],
        badges: ["Secluded", "Forest Views", "Fireplace"],
    },
];


// --- 2. Individual Slide Component ---
const Slide = ({ property, index, isActive, setActiveIndex }) => {
    const { image, type, address, subtitle, specs, badges } = property;

    // Conditional classes for expansion and grayscale effect
    const slideClass = isActive
        ? 'flex-[2.5] filter-none' // Expanded: uses Tailwind arbitrary value for flex: 2.5
        : 'flex-1 grayscale hover:filter-none'; // Collapsed: uses flex: 1

    // Conditional classes for moving/hiding content
    const contentYPosition = isActive ? 'bottom-8 md:bottom-20' : 'bottom-8';
    const numberPosition = isActive ? 'top-[-50px] text-4xl left-0' : 'bottom-8 left-8 text-6xl md:text-7xl';
    
    // onClick toggles the active state (expand/collapse)
    const handleClick = () => {
        setActiveIndex(isActive ? -1 : index);
    };

    return (
        <div
            className={`
                relative h-full bg-cover bg-center bg-no-repeat transition-all duration-700 ease-in-out cursor-pointer overflow-hidden
                ${slideClass}
                shadow-xl
            `}
            style={{ backgroundImage: `url('${image}')` }}
            onClick={handleClick}
        >
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            {/* Slide Number */}
            <div className={`absolute text-white/60 font-light leading-none transition-all duration-700 ease-in-out z-20 ${numberPosition}`}>
                {String(index + 1).padStart(2, '0')}
            </div>
            
            {/* New: Rotated/Side text (visible when collapsed) */}
            <div className={`
                absolute bottom-32 left-4 text-base md:text-lg text-white/90 font-light whitespace-nowrap transition-all duration-700 ease-in-out transform origin-left-bottom z-20
                ${isActive ? 'opacity-0' : 'rotate-[-90deg]'} // Hide when active
            `}>
                {type}
            </div>

            {/* View Details/Add button */}
            <div className={`
                absolute bottom-8 right-8 w-10 h-10 rounded-full border-2 border-green-400 flex items-center justify-center cursor-pointer transition-all duration-400 ease-in-out z-30
                ${isActive ? 'bg-green-400/10 hover:bg-green-400/30' : 'hover:bg-green-400/20'}
            `}>
                {/* Plus icon */}
                <Plus className={`w-4 h-4 text-green-400 transition-all duration-400 absolute ${isActive ? 'opacity-0 scale-0 rotate-180' : 'opacity-100 scale-100 rotate-0'}`} />
                {/* Two lines for the Minus icon */}
                <div className={`absolute w-4 h-0.5 bg-green-400 transition-all duration-400 ${isActive ? 'rotate-0 opacity-100 scale-100' : 'rotate-90 opacity-0 scale-0'}`} /> {/* Horizontal line */}
            </div>

            {/* Slide content (Property details) */}
            <div className={`absolute left-8 right-8 text-white z-20 transition-all duration-700 ease-in-out ${contentYPosition}`}>
                
                {/* New: Property Type (shown above title when expanded) */}
                <div className={`
                    text-white/90 font-light text-base md:text-lg whitespace-nowrap transition-all duration-700 ease-in-out mb-2
                    ${isActive ? 'opacity-100 translate-y-0 delay-[200ms]' : 'opacity-0 translate-y-8'} // Hide when inactive
                `}>
                    {type}
                </div>

                {/* Property Address (Main Title) */}
                <div className={`
                    font-light text-3xl md:text-5xl leading-tight mb-2 transition-all duration-600 ease-in-out
                    ${isActive ? 'opacity-100 translate-y-0 delay-[300ms]' : 'opacity-0 translate-y-8'}
                `}>
                    {address}
                </div>

                {/* Subtitle */}
                <div className={`
                    text-base text-white/80 mb-5 transition-all duration-600 ease-in-out
                    ${isActive ? 'opacity-100 translate-y-0 delay-[400ms]' : 'opacity-0 translate-y-8'}
                `}>
                    {subtitle}
                </div>

                {/* Specifications */}
                <div className={`
                    grid grid-cols-2 gap-x-8 gap-y-1 py-3 border-t border-b border-white/20 transition-all duration-600 ease-in-out
                    ${isActive ? 'opacity-100 translate-y-0 delay-[500ms]' : 'opacity-0 translate-y-8'}
                `}>
                    {specs.map((spec, i) => (
                        <div key={i} className={`
                            flex justify-between text-sm md:text-base transition-all duration-400 ease-in-out
                            ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}
                            `}
                            // Custom staggered delay
                            style={{ transitionDelay: isActive ? `${600 + i * 50}ms` : '0s' }}
                        >
                            <span className="text-white/70">{spec.label}</span>
                            <span className="text-white font-semibold">{spec.value}</span>
                        </div>
                    ))}
                </div>

                {/* Badges */}
                <div className={`
                    flex flex-wrap gap-3 mt-4 transition-all duration-600 ease-in-out
                    ${isActive ? 'opacity-100 translate-y-0 delay-[800ms]' : 'opacity-0 translate-y-8'}
                `}>
                    {badges.map((badge, i) => (
                        <div key={i} className={`
                            flex items-center gap-1.5 px-2.5 py-1 bg-white/10 text-green-300 rounded-full text-xs font-medium backdrop-blur-sm transition-all duration-300 ease-in-out
                            ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-80'}
                            `}
                            // Custom staggered delay
                            style={{ transitionDelay: isActive ? `${850 + i * 50}ms` : '0s' }}
                        >
                            <span className="text-green-400">•</span>
                            <span>{badge}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


// --- 3. Main Accordion Slider Component ---
const AccordionSlider = () => {
    const [activeIndex, setActiveIndex] = useState(-1);
    const slides = PROPERTY_DATA;

    // Next slide logic
    const nextSlide = () => {
        const nextIndex =
            activeIndex === -1 ? 0 : (activeIndex + 1) % slides.length;
        setActiveIndex(nextIndex);
    };

    // Previous slide logic
    const previousSlide = () => {
        const prevIndex =
            activeIndex === -1
                ? slides.length - 1
                : (activeIndex - 1 + slides.length) % slides.length;
        setActiveIndex(prevIndex);
    };

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowLeft") previousSlide();
            if (e.key === "ArrowRight") nextSlide();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [activeIndex]);

    // Handle touch/swipe gestures for mobile responsiveness
    useEffect(() => {
        let touchstartX = 0;
        let touchendX = 0;

        const checkDirection = () => {
            // Swipe right
            if (touchendX < touchstartX - 50) {
                nextSlide();
            }
            // Swipe left
            if (touchendX > touchstartX + 50) {
                previousSlide();
            }
        };

        const sliderElement = document.getElementById('accordion-slider');

        sliderElement.addEventListener('touchstart', (e) => {
            touchstartX = e.changedTouches[0].screenX;
        }, false);

        sliderElement.addEventListener('touchend', (e) => {
            touchendX = e.changedTouches[0].screenX;
            checkDirection();
        }, false);
    }, [nextSlide, previousSlide]);


    return (
        <div 
            id="accordion-slider"
            // Reduced max-width from max-w-full to max-w-6xl for smaller horizontal size
            className="w-full max-w-6xl h-[75vh] md:h-[95vh] relative overflow-hidden shadow-2xl rounded-none group"
        >
            {/* Featured Listings Banner */}
            {/* Note: Text is dark (text-gray-900) to contrast with white background */}
            <div className="absolute top-5 left-5 text-gray-900 text-sm font-semibold flex items-center gap-2 z-10 p-2 bg-white/50 rounded-full backdrop-blur-sm border border-gray-200">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Featured Listings
            </div>

            {/* Slider Container */}
            <div className="flex h-full relative">
                {slides.map((property, index) => (
                    <Slide
                        key={property.id}
                        property={property}
                        index={index}
                        isActive={activeIndex === index}
                        setActiveIndex={setActiveIndex}
                    />
                ))}
            </div>

            {/* Navigation arrows removed */}
        </div>
    );
}

// --- 4. App Wrapper Component (Default Export) ---
export default function App() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 md:p-12 font-sans overflow-hidden">
            <h1 className="text-4xl md:text-5xl font-light mb-10 text-black">
                MODERN LISTINGS 
            </h1>
            {/* Navigation instructions removed */}
            <AccordionSlider />
        </div>
    );
}