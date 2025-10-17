import React from "react";
// Updated imports with new, more modern and dynamic icons
import { CheckCircle, Crown, Zap, Rocket, Briefcase, Handshake, Target, TrendingUp, LayoutGrid, FileText } from "lucide-react";

// Plan data
const plans = [
    {
        title: "Starter",
        price: "Free",
        highlight: "For new developers exploring Spaceswala",
        features: [
            "List up to 3 projects",
            "Basic property visibility",
            "Access to verified broker network",
            "Email support",
            "Basic lead tracking",
        ],
        icon: <LayoutGrid className="w-6 h-6 text-white" />,
        bg: "bg-white",
        btnColor: "bg-cyan-600 hover:bg-cyan-700", // Unified Teal Button
        isRecommended: false,
        headerBg: "bg-cyan-700", // Unified Deep Teal header
    },
    {
        title: "Premium",
        price: "₹2,999/month",
        highlight: "Boost your project’s visibility & reach buyers faster",
        features: [
            "Unlimited project listings",
            "Featured on homepage & search results (Priority)",
            "Priority broker connections",
            "Dedicated lead dashboard & CRM integration",
            "Phone + Email support (24h SLA)",
        ],
        icon: <Rocket className="w-6 h-6 text-orange-400 fill-current" />,
        bg: "bg-white",
        // CRITICAL CHANGE: Updated to Modern Orange color scheme
        btnColor: "bg-orange-500 text-white hover:bg-orange-600 shadow-xl shadow-orange-500/50", // PREMIUM: Distinct Modern Orange Button
        priceColor: "text-orange-400",
        featureColor: "text-gray-700",
        checkIconColor: "text-orange-500", // Orange checkmarks
        isRecommended: true,
        headerBg: "bg-cyan-700", // Unified Deep Teal header
    },
    {
        title: "Elite",
        price: "₹6,999/month",
        highlight: "Expand your presence with targeted promotions",
        features: [
            "Unlimited listings with priority placement",
            "Exclusive promotion through verified brokers",
            "Hot verified buyer leads (Guaranteed volume)",
            "Performance & analytics reports (Quarterly deep dive)",
            "Dedicated relationship manager",
        ],
        icon: <Crown className="w-6 h-6 text-white" />,
        bg: "bg-white",
        btnColor: "bg-cyan-600 hover:bg-cyan-700", // Unified Teal Button
        isRecommended: false,
        headerBg: "bg-cyan-700", // Unified Deep Teal header
    },
    {
        title: "Enterprise",
        price: "Custom Pricing",
        highlight: "For large developers and enterprise partnerships",
        features: [
            "Bulk project onboarding via API integration",
            "Advanced lead & broker analytics (Custom reporting)",
            "Custom marketing campaigns & brand integration",
            "Broker coordination + site visit management",
            "24/7 premium support & dedicated channel",
        ],
        icon: <Briefcase className="w-6 h-6 text-white" />,
        bg: "bg-white",
        btnColor: "bg-cyan-600 hover:bg-cyan-700", // Unified Teal Button (used for "Inquire Now")
        isRecommended: false,
        headerBg: "bg-cyan-700", // Unified Deep Teal header
    },
];

// Added custom keyframe animation for the pulse effect
const pulseKeyframes = `
@keyframes shadow-pulse {
    0%, 100% { box-shadow: 0 25px 50px -12px rgba(6, 182, 212, 0.4), 0 0 0 0 rgba(6, 182, 212, 0); }
    50% { box-shadow: 0 25px 50px -12px rgba(6, 182, 212, 0.6), 0 0 0 5px rgba(6, 182, 212, 0.2); }
}
`;

const FeatureBox = ({ title, desc, icon }) => (
    <div
        className="bg-white rounded-2xl p-6 text-center shadow-lg transition duration-500 ease-in-out transform hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-200/50 border border-gray-100"
    >
        <div className="flex justify-center mb-3">
            {/* Base color changed to cyan */}
            <div className="p-3 rounded-full bg-cyan-100/70">
                 {icon}
            </div>
        </div>
        <h4 className="text-lg font-bold text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-500 text-sm">{desc}</p>
    </div>
);

const PricingCard = ({ plan }) => {
    const isRecommended = plan.isRecommended;
    
    // Base classes for the entire card container
    let baseClasses = `rounded-2xl shadow-xl transition duration-500 ease-in-out transform hover:scale-[1.03] cursor-pointer relative overflow-hidden flex flex-col h-full`;

    if (isRecommended) {
        // Updated ring color to orange for standout look
        baseClasses = `rounded-2xl shadow-2xl transition duration-500 ease-in-out transform hover:scale-[1.05] cursor-pointer relative overflow-hidden ring-4 ring-orange-400/80 z-10 flex flex-col h-full`;
    }

    // Orange for recommended, orange for others (provides good contrast on the dark header)
    const priceTextColor = isRecommended ? 'text-orange-400' : 'text-orange-300'; 

    return (
        <div className={`${baseClasses} ${isRecommended ? 'group' : ''} bg-white`}
            style={isRecommended ? { 
                boxShadow: '0 25px 50px -12px rgba(6, 182, 212, 0.5)',
            } : { border: '1px solid #e5e7eb' }}> 

            {/* HEADER SECTION - Dark, solid block (Reduced padding from p-8 to p-6) */}
            <div className={`p-6 rounded-t-2xl text-white ${plan.headerBg}`}>
                {isRecommended && (
                    <div className="absolute top-3 right-3 px-3 py-0.5 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                        Recommended
                    </div>
                )}
                
                {/* Title and Highlight */}
                <div className="flex items-center gap-2 mb-2">
                    {/* Icon container background changed to be more subtle (white/10) */}
                    <div className="p-1.5 rounded-full bg-white/10">
                        {plan.icon}
                    </div>
                    {/* Reduced title size from text-2xl to text-xl */}
                    <h3 className="text-xl font-extrabold">{plan.title}</h3>
                </div>
                {/* Reduced highlight margin from mb-6 to mb-4 */}
                <p className="text-xs opacity-80 mb-4">{plan.highlight}</p>

                {/* Price (Reduced vertical padding from pt-4 to pt-3) */}
                <div className="border-t border-white/20 pt-3">
                    {/* Reduced price size from text-3xl sm:text-4xl to text-2xl sm:text-3xl */}
                    <p className={`text-2xl sm:text-3xl font-black ${priceTextColor}`}>
                        {plan.price}
                    </p>
                    <p className="text-xs text-white/80 mt-1">(All features included)</p>
                </div>
            </div>

            {/* BODY SECTION - Features and Button (Reduced padding from p-8 pt-6 to p-6 pt-4) */}
            <div className={`p-6 pt-4 ${plan.bg} flex flex-col flex-grow`}>
                
                {/* Feature List Container - Use flex-grow to push content below it */}
                <div className="flex-grow">
                    {/* Reduced feature list size from text-base to text-sm and spacing from space-y-4 to space-y-3. Reduced margin from mb-8 to mb-6 */}
                    <ul className="space-y-3 text-sm mb-6 text-gray-700">
                        {plan.features.map((f, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                                {/* Reduced checkmark icon size from w-5 h-5 to w-4 h-4 */}
                                <CheckCircle className={`w-4 h-4 mt-0 flex-shrink-0 ${isRecommended ? plan.checkIconColor : 'text-green-500'}`} />
                                <span className="leading-snug">{f}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* Button (Reduced vertical padding from py-3 to py-2.5 and text size from text-lg to text-base) */}
                <button
                    className={`w-full py-2.5 rounded-xl text-base font-bold transition duration-300 ease-in-out shadow-lg transform hover:-translate-y-0.5
                                ${plan.btnColor} ${isRecommended ? 'text-white' : 'text-white'}`}
                >
                    {plan.price === "Custom Pricing" ? "Inquire Now" : "Get Started"}
                </button>
            </div>

            {/* Pulse effect style for recommended card on hover */}
            {isRecommended && (
                <style>{`
                    .group:hover {
                        animation: shadow-pulse 1.5s infinite;
                    }
                `}</style>
            )}
        </div>
    );
};

const ComplianceSection = () => (
    <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row items-start bg-cyan-50 p-6 rounded-2xl shadow-lg border border-cyan-200/50 gap-4">
            <div className="flex-shrink-0 p-3 bg-cyan-600 rounded-xl shadow-md">
                <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Developer Onboarding & Compliance Checklist
                </h3>
                <p className="text-gray-700 text-sm">
                    To ensure smooth onboarding and compliance with RERA guidelines, all developer partners are required to submit essential KYC documentation, including **Pan Card**, Aadhar Card, RERA Certificate, and registration documents during the final partnership agreement phase. Our team will guide you through the quick verification process.
                </p>
            </div>
        </div>
    </div>
);

const DeveloperPlans = () => {
    return (
        // FONT: Using 'Roboto'
        <section className="bg-gray-100 min-h-screen py-16 font-['Roboto', sans-serif]">
            {/* Custom CSS for the pulse effect */}
            <style>{pulseKeyframes}</style>

            {/* Header Section */}
            <div className="max-w-7xl mx-auto text-center px-6 mb-16">
                <p className="text-cyan-600 text-base font-semibold uppercase tracking-wider mb-2 flex items-center justify-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Scale Your Real Estate Business
                </p>
                {/* Title size adjusted for better visual hierarchy */}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                    Premium Developer Partnerships
                </h2>
                {/* Reduced text size to text-base */}
                <p className="text-gray-600 text-base max-w-3xl mx-auto">
                    Showcase your projects to thousands of active buyers and partner with our verified, managed broker network to secure faster sales velocity.
                </p>
            </div>

            {/* Why Choose Spaceswala (Reduced section margin from mb-24 to mb-16) */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mb-16 px-6">
                {[
                    {
                        title: "Managed Broker Network",
                        desc: "Partner with verified brokers who actively promote your listings and bring serious buyers.",
                        icon: <Handshake className="w-6 h-6 text-cyan-600" />,
                    },
                    {
                        title: "High-Intent Lead Flow",
                        desc: "Receive only hot, verified buyer leads filtered through our AI system to maximize conversion.",
                        icon: <Target className="w-6 h-6 text-orange-500" />,
                    },
                    {
                        title: "Brand Elevation",
                        desc: "Position your firm as a market leader with dedicated digital promotions across our ecosystem.",
                        icon: <TrendingUp className="w-6 h-6 text-pink-600" />,
                    },
                ].map((item, i) => (
                    <FeatureBox key={i} {...item} />
                ))}
            </div>

            {/* Pricing Plans (Uses sm:grid-cols-2 lg:grid-cols-4 for full responsiveness) */}
            <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-16 items-stretch">
                {plans.map((plan, i) => (
                    <div
                        key={i}
                        className={`relative h-full ${plan.isRecommended ? 'lg:scale-[1.05] z-10' : ''}`}
                    >
                        <PricingCard plan={plan} />
                    </div>
                ))}
            </div>

            {/* Compliance Section */}
            <ComplianceSection />

            {/* Final CTA Section */}
            <div className="max-w-7xl mx-auto px-6">
                {/* Enhanced CTA background (Reduced padding from p-12 md:p-16 to p-8 md:p-10) */}
                <div className="bg-cyan-700 text-white rounded-[2rem] p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl shadow-cyan-600/50 transition duration-500 hover:shadow-cyan-600/70">
                    <div className="lg:max-w-lg">
                        <h3 className="text-2xl font-extrabold mb-2 leading-snug">
                            Ready to Transform Your Sales Strategy?
                        </h3>
                        <p className="text-cyan-200 text-sm">
                            Schedule a free consultation with our partnership team to find the perfect plan tailored to your project pipeline and sales goals.
                        </p>
                    </div>
                    {/* Brighter button (Reduced padding from px-8 py-3 to px-6 py-2.5 and text size from text-lg to text-base) */}
                    <button className="bg-orange-500 text-white font-bold px-6 py-2.5 rounded-xl shadow-xl hover:bg-orange-600 transition duration-300 transform hover:-translate-y-0.5 w-full lg:w-auto text-base">
                        Book a Demo Call
                    </button>
                </div>
            </div>
        </section>
    );
};

export default DeveloperPlans;
