import React, { useRef } from "react";
import Homesidebar from "./Homesidebar";

// Import the section components
import HomeHero from "../Homesection/HomeHero";
import HomeStats from "../Homesection/HomeStats";
import HomeProperties from "../Homesection/HomeProperties";
import HomeFeaturesInnovative from "../Homesection/HomeFeaturesInnovative";
import HomeContact from "../Homesection/HomeContact"; // This is the component you asked to adjust
import HomeFeature from "../Homesection/HomeFeature"; 

const HomePage = () => {
    // Define the consistent header height for smooth scrolling and tracking
    const HEADER_HEIGHT = 80;

    // Sidebar refs
    const heroRef = useRef(null);
    const statsRef = useRef(null);
    const featuresRef = useRef(null); 
    const propertiesRef = useRef(null);
    const innovativeRef = useRef(null); 
    const contactRef = useRef(null);

    const sections = [
        { id: "hero", name: "Hero", ref: heroRef },
        { id: "stats", name: "Stats", ref: statsRef },
        { id: "features", name: "Features", ref: featuresRef }, 
        { id: "properties", name: "Properties", ref: propertiesRef },
        { id: "innovative", name: "Why Us", ref: innovativeRef }, 
        { id: "contact", name: "Contact", ref: contactRef },
    ];

    const scrollToSection = (ref) => {
        if (ref?.current) {
            const topOffset = ref.current.offsetTop; 
            window.scrollTo({
                // Scroll to the element's top position minus the HEADER_HEIGHT.
                top: topOffset - HEADER_HEIGHT, 
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="flex">
            {/* Sidebar */}
            <Homesidebar sections={sections} scrollToSection={scrollToSection} />

            {/* Main Content Container - Note: flex-1 ensures the content wraps around the fixed sidebar */}
            <main className="flex-1 ">
                {/* 1. Hero Section - Ref attached directly, relying on component's internal height */}
                <HomeHero ref={heroRef} />

                {/* 2. Stats Section */}
                <HomeStats ref={statsRef} />

                {/* 3. Original Features Section (Added scroll-mt-20 for better header clearance) */}
                <section ref={featuresRef} className="w-full scroll-mt-20">
                    <HomeFeature />
                </section>

                {/* 4. Properties Section */}
                <HomeProperties ref={propertiesRef} />

                {/* 5. Innovative Features Section */}
                <HomeFeaturesInnovative ref={innovativeRef} />

                {/* 6. Contact Section - ***Adjusted for Height and Tracking*** */}
                {/* We add min-h-[90vh] to ensure the section is tall enough for smooth tracking */}
                <section ref={contactRef} id="contact" className="min-h-[90vh] scroll-mt-20"> 
                    <HomeContact />
                </section>
            </main>
        </div>
    );
};

export default HomePage;