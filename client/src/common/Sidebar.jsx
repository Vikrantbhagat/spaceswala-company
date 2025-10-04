import React, { useState, useEffect, useCallback } from 'react';
// 1. IMPORT PROFESSIONALLY DESIGNED ICONS FROM LUCIDE
import { 
    UserCircle, X, ChevronRight, ChevronLeft, CheckCircle, Download, 
    Link, Home, DollarSign, MessageSquare, Zap, Bookmark, Wallet, 
    PackageCheck, Shield, Wrench, Lightbulb, BellOff, Flag 
} from 'lucide-react';


// Mock the useNavigate hook since this component is standalone
const mockNavigate = (path) => console.log(`Navigating to: ${path}`);
const useNavigate = () => mockNavigate;

// Utility hook to detect if the screen is large (lg) or greater
const useIsLargeScreen = () => {
    // 1024px is the Tailwind 'lg' breakpoint
    const checkIsLarge = useCallback(() => typeof window !== 'undefined' && window.innerWidth >= 1024, []);
    const [isLarge, setIsLarge] = useState(checkIsLarge());

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const handleResize = () => setIsLarge(checkIsLarge());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [checkIsLarge]);

    return isLarge;
};


// --- Data Structure (Unchanged) ---
const secondaryPanelLinks = {
    "Zero Brokerage Properties": {
        title: "Zero Brokerage & Owner-Listed Properties",
        columns: [
            { title: "Residential Listings", links: ["Flats & Apartments", "Villas & Houses", "Studio Apartments", "PG & Co-Living"] },
            { title: "Commercial Spaces", links: ["Office Spaces", "Shops & Showrooms", "Warehouse & Industrial", "Commercial Lands"] },
            { title: "Legal & Documentation", links: ["Agreement Generator", "Tenant Verification", "Property Valuation", "Legal Consultation"] },
            { title: "Explore More", links: ["Project Listings", "New Builders", "Area Guides"] },
        ]
    },
    "My Transactions": {
        title: "Centralized Financial Hub",
        columns: [
            { title: "Payments & Dues", links: ["View All Payments", "Pending Dues", "Security Deposit Status"] },
            { title: "Receipts & Tax", links: ["Download Tax Receipts", "View E-Statements", "Manage Deposits"] },
            { title: "Account Management", links: ["Update Payment Methods", "Dispute a Charge", "Subscription Details"] },
            { title: "Rewards & Offers", links: ["View Cashback", "Referral Bonuses", "Promotional Vouchers"] },
        ]
    },
    "My Reviews": {
        title: "Ratings, Reviews, and Feedback",
        columns: [
            { title: "Your Contributions", links: ["Properties Reviewed", "Write a New Review", "View Seller Ratings"] },
            { title: "Profile Management", links: ["Check User Trust Score", "Improve Your Profile", "Verification Status"] },
            { title: "Service Feedback", links: ["Rate Services Used", "Suggest Feature", "Platform Guidelines"] },
            { title: "Community", links: ["Forum Discussions", "Top Reviewers", "Report Issues"] },
        ]
    },
    "Quick Links": {
        title: "Essential Shortcuts & Tools",
        columns: [
            { title: "Search Tools", links: ["Advanced Filters", "Search by Landmark", "Nearby Amenities"] },
            { title: "Market Data", links: ["Local Area Reports", "Price Trend Analysis", "Affordability Check"] },
            { title: "Calculators", links: ["Mortgage Calculator", "Stamp Duty Calculator", "EMI Calculator"] },
            { title: "Help & Support", links: ["FAQ", "Contact Customer Service", "System Status"] },
        ]
    },
    "default": {
        title: "Select an Action to Explore the Menu",
        columns: [
            { title: "Platform Overview", links: ["Home Page", "About Us", "Careers", "Investors"] },
            { title: "Quick Access", links: ["Rentals", "Buy Property", "New Projects", "Commercial"] },
            { title: "Policies", links: ["Terms of Service", "Privacy Policy", "Sitemap", "Legal Notice"] },
            { title: "Mobile Apps", links: ["iOS App Download", "Android App Download"] },
        ]
    }
};

const getPanelContent = (item) => {
    if (secondaryPanelLinks[item]) {
        return secondaryPanelLinks[item];
    }
    // Fallback logic for items without dedicated content
    switch (item) {
        case 'Saved':
        case 'Housing Edge':
        case 'Residential Packages':
        case 'Pay Rent':
            return secondaryPanelLinks["Quick Links"]; 
        default:
            return secondaryPanelLinks.default;
    }
};

// --- Link Column Renderer (Enhanced Animations) ---
const SecondaryLinkPanel = ({ content, onClose, navigate, isMobileOverlay = false }) => (
    <div className={`p-6 ${isMobileOverlay ? 'h-full flex flex-col' : 'h-full'}`}>
        {/* Mega Menu Header */}
        <h1 className={`text-2xl lg:text-3xl font-extrabold text-gray-800 mb-6 lg:mb-8 pb-3 tracking-tight border-b ${isMobileOverlay ? 'border-blue-400/50' : 'border-gray-300/50'}`}>
            {content.title}
            {/* Modern underline accent - VIBRANT CYANN */}
            <span className="block h-1 w-16 bg-cyan-500 rounded-full mt-2 shadow-lg shadow-cyan-500/50 transition-all duration-500 opacity-90 hover:w-20"></span>
        </h1>

        {/* Link Columns Grid - Responsive grid layout */}
        <div className={`grid gap-x-10 gap-y-6 ${isMobileOverlay ? 'grid-cols-2 flex-1 overflow-y-auto' : 'grid-cols-4'}`}>
            {content.columns.map((column, colIndex) => (
                <div key={colIndex} className="space-y-3">
                    {/* Column Title - High contrast DEEP BLUE Text */}
                    <h3 className="text-xs lg:text-sm font-extrabold text-blue-700/90 uppercase pb-1 mb-3 tracking-wider border-b-2 border-gray-300/50">
                        {column.title}
                    </h3>
                    {/* Links */}
                    <ul className="space-y-1">
                        {column.links.map((link, linkIndex) => (
                            <li 
                                key={linkIndex} 
                                // Enhanced animation: subtle scale and fade in on entry (simulated with transition-delay for stagger)
                                className="flex items-center text-sm lg:text-base font-medium text-gray-700 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1 p-1 -ml-1 rounded-md group hover:bg-cyan-500/5"
                                style={{ transitionDelay: `${linkIndex * 50}ms`, animation: 'link-fade-in 0.3s ease-out' }} // Staggered entry
                                onClick={() => {navigate(`/${link.toLowerCase().replace(/\s/g, '-')}`); onClose();}}
                            >
                                {/* Link Icon - Contrasting VIBRANT BLUE (Using Lucide Link) */}
                                <Link className="mr-3 text-blue-500/80 w-4 h-4 flex-shrink-0 transition-colors group-hover:text-cyan-500" /> 
                                <span>{link}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>

        {/* Custom CSS for Link Fade-In Animation (Simulated) */}
        <style jsx="true">{`
            @keyframes link-fade-in {
                from { opacity: 0; transform: translateY(5px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `}</style>
    </div>
);


// --- Enhanced Menu Item component with Status Badge and Animation ---
// 2. USE PROP DESTRUCTURING FOR ICON COMPONENT
const MenuItem = ({ icon: Icon, text, onAction, isCurrent, isLargeScreen, badgeText, badgeColor = 'bg-cyan-500' }) => {
    const isMobile = !isLargeScreen;
    
    // Determine the action: click for mobile, hover for desktop
    const props = isMobile 
        ? { onClick: () => onAction(text) } 
        : { onMouseEnter: () => onAction(text) };
    
    // Custom "Springy" Ease for transitions
    const springEase = 'cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    return (
        <div
            className={`relative flex items-center justify-between space-x-4 p-4 transition-all duration-300 cursor-pointer group rounded-xl ${isMobile ? 'mx-4' : 'mx-4'} hover:bg-cyan-500/10`} // Subtle hover with Cyan
            style={{ transitionTimingFunction: springEase }}
            {...props}
        >
            <div className="flex items-center space-x-4">
                {/* Icon color for active/inactive - Cyan accent (Render the passed Lucide Component) */}
                <div className={`text-xl w-6 h-6 transition-colors duration-300 ${isCurrent ? 'text-cyan-600' : 'text-blue-500'}`}>
                    <Icon className="w-6 h-6" />
                </div> 
                {/* Text color for active/inactive */}
                <span className={`font-semibold transition-colors duration-300 ${isCurrent ? 'text-gray-900' : 'text-gray-700'}`}>{text}</span>
            </div>
            
            {/* Status Badge (New Feature) */}
            {badgeText && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ml-auto ${badgeColor} shadow-md shadow-gray-500/30`}>
                    {badgeText}
                </span>
            )}
            
            {/* Desktop Hover Underline - Electric Cyan, Springy animation */}
            {isLargeScreen && (
                <div 
                    className={`absolute bottom-0 left-0 h-0.5 bg-cyan-500 transition-all duration-300 ease-out 
                        ${isCurrent ? 'w-full shadow-lg shadow-cyan-500/50' : 'w-0 group-hover:w-full'}
                    `}
                    style={{ borderRadius: '0 0 4px 4px', transitionTimingFunction: springEase }}
                ></div>
            )}

            {/* Arrow - Rotates on hover/active for a modern feel (Using Lucide ChevronRight) */}
            <ChevronRight className={`w-4 h-4 transition-all duration-300 ${isCurrent ? 'text-cyan-600 translate-x-1' : 'text-blue-500 opacity-60 group-hover:opacity-100 group-hover:translate-x-0'}`} />
        </div>
    );
};

// ** NEW: CENTRALIZED WATER EFFECT CLASS **
// Uses higher blur (3xl) and lower opacity (bg-white/70) for maximum glass effect.
const WATER_GLASS_EFFECT = "bg-white/70 backdrop-blur-3xl border border-white/50 shadow-2xl shadow-blue-500/20"; 

/**
 * App Component (Sidebar) - Implements a Responsive Mega-Menu Drawer/Sidebar.
 * ENHANCED WITH VIBRANT BLUE & ELECTRIC CYAN FOR A MODERN, HIGH-CONTRAST LOOK.
 * ENHANCED ANIMATIONS: Spring-like transitions and subtle link entrance effects.
 * WATER EFFECT: Applied to all panels for a full glassmorphism experience.
 */
export default function App({ isOpen = true, onClose = () => {}, userImageUrl = "https://randomuser.me/api/portraits/men/1.jpg" }) {
    const navigate = useNavigate();
    const isLargeScreen = useIsLargeScreen();

    // State for Desktop Hover behavior
    const [isHovering, setIsHovering] = useState(false);
    // Initialize with a default or a non-null item so the content panel isn't empty on hover
    const [hoveredItem, setHoveredItem] = useState('Quick Links'); 

    // State for Mobile Click/Drill-down behavior
    const [activeItem, setActiveItem] = useState(null); // The item whose secondary panel is currently displayed on mobile

    const currentContentItem = isLargeScreen ? hoveredItem : (activeItem || 'default');
    const content = getPanelContent(currentContentItem);
    
    // 3. UPDATED ACTION ITEMS WITH LUCIDE ICONS
    const actionItems = [
        { icon: Home, text: "Zero Brokerage Properties", badge: 'New' },
        { icon: DollarSign, text: "My Transactions" },
        { icon: MessageSquare, text: "My Reviews" },
        { icon: Zap, text: "Quick Links" },
        { icon: Bookmark, text: "Saved", badge: '3 Items' },
        { icon: Wallet, text: "Pay Rent" },
        { icon: PackageCheck, text: "Residential Packages" },
        { icon: Shield, text: "Housing Edge" },
        { icon: Wrench, text: "Services" },
        { icon: Lightbulb, text: "Housing Advice" },
        { icon: BellOff, text: "Unsubscribe Alerts" },
        { icon: Flag, text: "Report a Fraud" },
    ];

    // Unified action handler for both hover (desktop) and click (mobile)
    const handleAction = (itemText) => {
        if (isLargeScreen) {
            setHoveredItem(itemText);
            setIsHovering(true); // Keep secondary panel open
        } else {
            setActiveItem(itemText);
        }
    };
    
    const handleBack = () => setActiveItem(null);

    // Custom "Springy" Ease for menu animations
    const springEaseFunction = 'cubic-bezier(0.8, 0.0, 0.2, 1.2)'; // More pronounced spring effect

    // --- RENDER SECTIONS (Updated for Enhanced Colors and Glass Theme) ---

    const renderHeader = () => (
        // Apply WATER_GLASS_EFFECT and remove old styles
        <div className={`flex items-center justify-between text-gray-900 p-6 z-10 border-b border-white/80 ${WATER_GLASS_EFFECT}`}>
            {activeItem && !isLargeScreen ? (
                // Mobile Back Button
                <button 
                    onClick={handleBack} 
                    className="text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-xl mr-4 bg-white/70 hover:bg-white shadow-md active:scale-95"
                    aria-label="Go back to main menu"
                >
                    {/* Using Lucide ChevronLeft */}
                    <ChevronLeft className="w-6 h-6" />
                </button>
            ) : (
                // Profile Info
                <div className="flex items-center space-x-4">
                    {userImageUrl ? (
                        <img 
                            src={userImageUrl} 
                            alt="User Profile" 
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/48x48/2563EB/ffffff?text=U"; }}
                            className="w-12 h-12 rounded-full border-3 border-blue-500 object-cover flex-shrink-0 shadow-lg ring-2 ring-cyan-400/50" 
                        />
                    ) : (
                        // Icon in VIBRANT BLUE (Using Lucide UserCircle)
                        <UserCircle className="text-5xl w-10 h-10 text-blue-600 flex-shrink-0" /> 
                    )}
                    
                    <div>
                        <h2 className="text-xl font-extrabold tracking-wide text-gray-900">Hello, User 👋</h2>
                        <div className="flex items-center text-sm font-medium text-gray-600 mt-1">
                            {/* Checkmark in a contrasting ELECTRIC CYAN (Using Lucide CheckCircle) */}
                            <CheckCircle className="text-cyan-500 mr-2 w-4 h-4 stroke-2 flex-shrink-0" /> 
                            <span>Verified & Personalized</span>
                        </div>
                    </div>
                </div>
            )}
            
            {/* Close Button (Always present) */}
            <button 
                onClick={onClose} 
                className="text-gray-600 hover:text-red-500 transition-colors p-2 rounded-xl hover:bg-gray-100/50 ml-auto shadow-sm active:scale-95"
                aria-label="Close menu"
            >
                {/* Using Lucide X */}
                <X className="w-6 h-6" />
            </button>
        </div>
    );

    const renderMobileContent = () => {
        if (activeItem) {
            // Mobile: Nested secondary panel view
            return (
                <SecondaryLinkPanel 
                    content={content} 
                    onClose={onClose} 
                    navigate={navigate} 
                    isMobileOverlay={true} 
                />
            );
        }

        // Mobile: Main menu list view
        return (
            <div className="flex-1 overflow-y-auto"> 
                <div className="py-6 space-y-1">
                    {/* Section title for light theme with better contrast */}
                    <h3 className="text-sm font-extrabold uppercase text-blue-500 px-6 mb-4 pt-1 border-b-2 border-gray-300/70 pb-3 tracking-widest">
                        PLATFORM NAVIGATION
                    </h3>
                    
                    {actionItems.map((item) => (
                        <MenuItem 
                            key={item.text} 
                            // Pass the Lucide component directly
                            icon={item.icon} 
                            text={item.text} 
                            onAction={handleAction}
                            isCurrent={false} 
                            isLargeScreen={false}
                            badgeText={item.badge}
                        />
                    ))}
                </div>
            </div>
        );
    };

    const renderDesktopMainPanel = () => (
        // Main panel is scrollable and shows the list of top-level links
        <div className="flex-1 overflow-y-auto">
            <div className="py-6 space-y-1">
                {/* Section title for light theme with better contrast */}
                <h3 className="text-sm font-extrabold uppercase text-blue-500 px-6 mb-4 pt-1 border-b-2 border-gray-300/70 pb-3 tracking-widest">
                    PLATFORM NAVIGATION
                </h3>
                
                {actionItems.map((item) => (
                    <MenuItem 
                        key={item.text} 
                        // Pass the Lucide component directly
                        icon={item.icon} 
                        text={item.text} 
                        onAction={handleAction}
                        isCurrent={hoveredItem === item.text}
                        isLargeScreen={true}
                        badgeText={item.badge}
                    />
                ))}
            </div>
        </div>
    );

    // Footer with a full water effect background
    const renderFooter = () => (
        // Apply WATER_GLASS_EFFECT and remove old styles
        <div className={`p-6 border-t border-white/80 z-10 ${WATER_GLASS_EFFECT}`}>
            {/* PRIMARY BUTTON: LOGIN/SIGN UP (Vibrant Blue with Cyan Glow) */}
            <button
                onClick={() => navigate('/login')}
                className="w-full bg-blue-600 text-white 
                             px-4 py-3 rounded-xl font-extrabold text-lg 
                             transition-all duration-300 
                             shadow-xl shadow-blue-500/50 
                             hover:bg-blue-700 hover:shadow-2xl hover:shadow-cyan-500/70
                             active:scale-[0.97] mb-4"
                style={{ transitionTimingFunction: springEaseFunction }}
            >
                Log In / Sign Up
            </button>

            {/* SECONDARY BUTTON: DOWNLOAD APP (Sharp Contrast Blue) */}
            <a
                href="#"
                className="w-full flex items-center justify-center space-x-2 
                             bg-white/60 border-2 border-blue-500/30 hover:border-cyan-500 
                             py-2.5 rounded-xl transition-all duration-300 
                             text-blue-700 font-bold text-base
                             shadow-lg hover:shadow-xl hover:shadow-cyan-300/50 hover:text-cyan-600 active:scale-97"
            >
                {/* Icon in contrasting ELECTRIC CYAN (Using Lucide Download) */}
                <Download className="w-5 h-5 text-cyan-500 flex-shrink-0 transition-colors" />
                <span>Download Our Mobile App</span>
            </a>
        </div>
    );


    return (
        <>
            {/* Backdrop: Fully responsive, covers entire viewport (Smoother fade) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/15 backdrop-blur-sm z-40 transition-opacity duration-500" // Slower, smoother fade
                    onClick={onClose}
                ></div>
            )}

            {/* // --- DESKTOP VIEW --- */}
            {isLargeScreen && isOpen && (
                <div 
                    className="fixed top-0 right-0 h-full z-50 pointer-events-none transition-transform duration-500 ease-out"
                    style={{ width: `calc(384px + 100vw - 384px)`, transitionTimingFunction: springEaseFunction }}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    <div className="flex h-full w-full justify-end">
                        {/* --- DESKTOP SECONDARY MEGA MENU PANEL (Water Effect) --- */}
                        <div
                            // Apply WATER_GLASS_EFFECT
                            className={`h-full z-50 transform transition-all duration-200 ease-linear overflow-hidden
                                w-[calc(100vw-384px)] pointer-events-auto border-l border-cyan-300/50 
                                ${WATER_GLASS_EFFECT}
                                ${isHovering ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-100%]'}
                            `}
                            style={{ maxWidth: `calc(100vw - 384px)` }}
                        >
                            <div className="p-12 h-full relative">
                                {/* Subtle internal shadow/fade for depth */}
                                <div className="absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-white/50 to-transparent pointer-events-none"></div>
                                <SecondaryLinkPanel 
                                    content={content} 
                                    onClose={onClose} 
                                    navigate={navigate} 
                                />
                            </div>
                        </div>

                        {/* --- MAIN SIDEBAR (Water Effect) --- */}
                        <div
                            // Apply WATER_GLASS_EFFECT
                            className={`h-full w-[384px] text-gray-900 overflow-hidden pointer-events-auto ${WATER_GLASS_EFFECT}`}
                        >
                            <div className="flex flex-col h-full">
                                {/* Header: Already using Water Effect */}
                                {renderHeader()}

                                {/* Content Area: Main list */}
                                <div className="flex-1 overflow-y-auto">
                                    {renderDesktopMainPanel()}
                                </div>
                                
                                {/* Footer: Already using Water Effect */}
                                {renderFooter()}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- MOBILE/SMALL SCREEN VIEW (Water Effect & Spring Animation) --- */}
            {!isLargeScreen && (
                <div
                    // Apply WATER_GLASS_EFFECT
                    className={`fixed top-0 right-0 h-full w-full text-gray-900 z-50 transform transition-transform duration-500 overflow-hidden
                        ${WATER_GLASS_EFFECT}
                        ${isOpen ? 'translate-x-0' : 'translate-x-full'} 
                    `}
                    style={{ transitionTimingFunction: springEaseFunction }}
                >
                    <div className="flex flex-col h-full">
                        {renderHeader()}
                        <div className="flex-1 overflow-y-auto">
                            {renderMobileContent()}
                        </div>
                        {renderFooter()}
                    </div>
                </div>
            )}
        </>
    );
}